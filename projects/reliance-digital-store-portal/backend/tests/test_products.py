from copy import deepcopy

import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.services import product_service

client = TestClient(app)


@pytest.fixture(autouse=True)
def restore_products():
    original_products = deepcopy(product_service._PRODUCTS)
    yield
    product_service._PRODUCTS[:] = original_products


def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_list_products():
    response = client.get("/api/products")
    assert response.status_code == 200
    assert len(response.json()) == 4


def test_search_products():
    response = client.get("/api/products?search=headphones")
    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["id"] == 102


def test_product_not_found():
    response = client.get("/api/products/999")
    assert response.status_code == 404


def test_low_stock_products():
    response = client.get("/api/products/low-stock?threshold=5")
    assert response.status_code == 200
    assert {item["id"] for item in response.json()} == {102, 103}


@pytest.mark.parametrize("stock_quantity", [0, 8])
def test_update_product_stock(stock_quantity):
    response = client.patch(
        "/api/products/102/stock",
        json={"stock_quantity": stock_quantity},
    )

    assert response.status_code == 200
    assert response.json()["id"] == 102
    assert response.json()["stock_quantity"] == stock_quantity
    assert client.get("/api/products/102").json()["stock_quantity"] == stock_quantity


@pytest.mark.parametrize("stock_quantity", [-1, 1.5, "8", True])
def test_update_product_stock_rejects_invalid_quantity(stock_quantity):
    response = client.patch(
        "/api/products/102/stock",
        json={"stock_quantity": stock_quantity},
    )

    assert response.status_code == 422


def test_update_product_stock_not_found():
    response = client.patch(
        "/api/products/999/stock",
        json={"stock_quantity": 8},
    )

    assert response.status_code == 404
    assert response.json() == {"detail": "Product not found"}
