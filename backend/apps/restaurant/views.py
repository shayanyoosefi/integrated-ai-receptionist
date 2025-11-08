from rest_framework import viewsets, permissions, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Restaurant, MenuItem, Combo, Customer, Order, Feedback
from .serializers import (
    RestaurantSerializer, MenuItemSerializer, ComboSerializer,
    CustomerSerializer, OrderSerializer, FeedbackSerializer
)


class RestaurantViewSet(viewsets.ModelViewSet):
    queryset = Restaurant.objects.all()
    serializer_class = RestaurantSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'description', 'address']
    ordering_fields = ['name', 'created_at']
    filterset_fields = ['is_active']

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

    @action(detail=True, methods=['post'])
    def toggle_active(self, request, pk=None):
        restaurant = self.get_object()
        restaurant.is_active = not restaurant.is_active
        restaurant.save()
        return Response({'status': 'success'})


class MenuItemViewSet(viewsets.ModelViewSet):
    serializer_class = MenuItemSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'description', 'category']
    ordering_fields = ['name', 'price', 'category']
    filterset_fields = ['category', 'is_available']

    def get_queryset(self):
        return MenuItem.objects.filter(restaurant_id=self.kwargs['restaurant_pk'])

    def perform_create(self, serializer):
        serializer.save(restaurant_id=self.kwargs['restaurant_pk'])


class ComboViewSet(viewsets.ModelViewSet):
    serializer_class = ComboSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'description']
    ordering_fields = ['name', 'price']
    filterset_fields = ['is_available']

    def get_queryset(self):
        return Combo.objects.filter(restaurant_id=self.kwargs['restaurant_pk'])

    def perform_create(self, serializer):
        serializer.save(restaurant_id=self.kwargs['restaurant_pk'])


class CustomerViewSet(viewsets.ModelViewSet):
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if self.request.user.is_staff:
            return Customer.objects.all()
        return Customer.objects.filter(user=self.request.user)

    @action(detail=True, methods=['post'])
    def toggle_favorite(self, request, pk=None):
        customer = self.get_object()
        restaurant_id = request.data.get('restaurant_id')
        if restaurant_id:
            if customer.favorite_restaurants.filter(id=restaurant_id).exists():
                customer.favorite_restaurants.remove(restaurant_id)
                action = 'removed'
            else:
                customer.favorite_restaurants.add(restaurant_id)
                action = 'added'
            return Response({'status': 'success', 'action': action})
        return Response({'status': 'error', 'message': 'restaurant_id is required'}, status=400)


class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    ordering_fields = ['created_at', 'status']
    filterset_fields = ['status']

    def get_queryset(self):
        user = self.request.user
        if user.is_staff:
            return Order.objects.all()
        if hasattr(user, 'restaurants'):
            return Order.objects.filter(restaurant__in=user.restaurants.all())
        return Order.objects.filter(customer__user=user)

    @action(detail=True, methods=['post'])
    def update_status(self, request, pk=None):
        order = self.get_object()
        status = request.data.get('status')
        if status in dict(Order.STATUS_CHOICES):
            order.status = status
            order.save()
            return Response({'status': 'success'})
        return Response({'status': 'error', 'message': 'Invalid status'}, status=400)


class FeedbackViewSet(viewsets.ModelViewSet):
    serializer_class = FeedbackSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['comment']
    ordering_fields = ['rating', 'created_at']
    filterset_fields = ['rating']

    def get_queryset(self):
        user = self.request.user
        if user.is_staff:
            return Feedback.objects.all()
        if hasattr(user, 'restaurants'):
            return Feedback.objects.filter(restaurant__in=user.restaurants.all())
        return Feedback.objects.filter(customer__user=user)