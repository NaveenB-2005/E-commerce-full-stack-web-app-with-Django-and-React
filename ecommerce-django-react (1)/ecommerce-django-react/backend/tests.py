from django.test import TestCase
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from rest_framework import status
from products.models import Product, Category

User = get_user_model()


class AuthTestCase(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_register(self):
        res = self.client.post('/api/auth/register/', {
            'username': 'testuser', 'email': 'test@example.com',
            'password': 'testpass123', 'password2': 'testpass123'
        })
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)

    def test_login(self):
        User.objects.create_user(username='u', email='u@e.com', password='pass1234')
        res = self.client.post('/api/auth/login/', {'email': 'u@e.com', 'password': 'pass1234'})
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertIn('access', res.data)
        self.assertIn('refresh', res.data)

    def test_login_wrong_password(self):
        User.objects.create_user(username='u2', email='u2@e.com', password='correct')
        res = self.client.post('/api/auth/login/', {'email': 'u2@e.com', 'password': 'wrong'})
        self.assertEqual(res.status_code, status.HTTP_401_UNAUTHORIZED)


class ProductTestCase(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.cat = Category.objects.create(name='Electronics', slug='electronics')
        self.product = Product.objects.create(
            category=self.cat, name='Laptop', description='A laptop',
            price='999.99', stock=10, is_active=True
        )

    def test_list_products(self):
        res = self.client.get('/api/products/')
        self.assertEqual(res.status_code, status.HTTP_200_OK)

    def test_product_detail(self):
        res = self.client.get(f'/api/products/{self.product.id}/')
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.data['name'], 'Laptop')

    def test_search_products(self):
        res = self.client.get('/api/products/?search=Laptop')
        self.assertEqual(res.status_code, status.HTTP_200_OK)

    def test_create_product_requires_admin(self):
        res = self.client.post('/api/products/', {'name': 'Phone', 'price': '499.99'})
        self.assertEqual(res.status_code, status.HTTP_401_UNAUTHORIZED)


class CartTestCase(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(username='cartuser', email='cart@e.com', password='pass1234')
        self.cat = Category.objects.create(name='Tech', slug='tech')
        self.product = Product.objects.create(
            category=self.cat, name='Mouse', price='29.99', stock=5, is_active=True
        )
        res = self.client.post('/api/auth/login/', {'email': 'cart@e.com', 'password': 'pass1234'})
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {res.data['access']}")

    def test_get_empty_cart(self):
        res = self.client.get('/api/cart/')
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.data['item_count'], 0)

    def test_add_to_cart(self):
        res = self.client.post('/api/cart/add/', {'product_id': self.product.id, 'quantity': 2})
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.data['item_count'], 1)

    def test_cart_requires_auth(self):
        self.client.credentials()
        res = self.client.get('/api/cart/')
        self.assertEqual(res.status_code, status.HTTP_401_UNAUTHORIZED)
