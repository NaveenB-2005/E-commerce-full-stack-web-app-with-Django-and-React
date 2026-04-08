from django.urls import path
from .views import CartView, CartAddView, CartItemUpdateView

urlpatterns = [
    path('', CartView.as_view(), name='cart'),
    path('add/', CartAddView.as_view(), name='cart-add'),
    path('item/<int:pk>/', CartItemUpdateView.as_view(), name='cart-item'),
]
