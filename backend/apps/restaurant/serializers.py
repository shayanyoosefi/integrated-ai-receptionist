from rest_framework import serializers
from .models import Restaurant, MenuItem, Combo, Customer, Order, OrderItem, OrderCombo, Feedback


class MenuItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = MenuItem
        fields = ['id', 'name', 'description', 'price', 'category', 'is_available']


class ComboSerializer(serializers.ModelSerializer):
    items = MenuItemSerializer(many=True, read_only=True)

    class Meta:
        model = Combo
        fields = ['id', 'name', 'description', 'items', 'price', 'is_available']


class RestaurantSerializer(serializers.ModelSerializer):
    menu_items = MenuItemSerializer(many=True, read_only=True)
    combos = ComboSerializer(many=True, read_only=True)

    class Meta:
        model = Restaurant
        fields = ['id', 'name', 'description', 'address', 'phone', 'owner', 'is_active', 'menu_items', 'combos']


class CustomerSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(source='user.email', read_only=True)
    favorite_restaurants = RestaurantSerializer(many=True, read_only=True)

    class Meta:
        model = Customer
        fields = ['id', 'email', 'phone', 'address', 'favorite_restaurants']


class OrderItemSerializer(serializers.ModelSerializer):
    item_name = serializers.CharField(source='item.name', read_only=True)

    class Meta:
        model = OrderItem
        fields = ['id', 'item', 'item_name', 'quantity', 'price_at_time']


class OrderComboSerializer(serializers.ModelSerializer):
    combo_name = serializers.CharField(source='combo.name', read_only=True)

    class Meta:
        model = OrderCombo
        fields = ['id', 'combo', 'combo_name', 'quantity', 'price_at_time']


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(source='orderitem_set', many=True, read_only=True)
    combos = OrderComboSerializer(source='ordercombo_set', many=True, read_only=True)
    restaurant_name = serializers.CharField(source='restaurant.name', read_only=True)
    customer_email = serializers.CharField(source='customer.user.email', read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'customer', 'customer_email', 'restaurant', 'restaurant_name',
                 'items', 'combos', 'total_amount', 'status', 'notes',
                 'delivery_address', 'created_at', 'updated_at']


class FeedbackSerializer(serializers.ModelSerializer):
    customer_email = serializers.CharField(source='customer.user.email', read_only=True)
    restaurant_name = serializers.CharField(source='restaurant.name', read_only=True)

    class Meta:
        model = Feedback
        fields = ['id', 'order', 'rating', 'comment', 'customer_email',
                 'restaurant_name', 'created_at']