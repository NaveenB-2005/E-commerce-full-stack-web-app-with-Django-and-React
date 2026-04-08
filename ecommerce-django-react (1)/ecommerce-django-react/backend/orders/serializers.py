from rest_framework import serializers
from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    subtotal = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = OrderItem
        fields = ('id', 'product', 'product_name', 'price', 'quantity', 'subtotal')


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = ('id', 'status', 'payment_method', 'payment_status',
                  'shipping_address', 'total_price', 'items', 'created_at')
        read_only_fields = ('id', 'status', 'payment_status', 'total_price', 'created_at')


class CheckoutSerializer(serializers.Serializer):
    shipping_address = serializers.CharField()
    payment_method = serializers.ChoiceField(choices=['simulated', 'cod'], default='simulated')
