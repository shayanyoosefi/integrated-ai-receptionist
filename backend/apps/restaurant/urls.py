from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'restaurants', views.RestaurantViewSet, basename='restaurant')
router.register(r'customers', views.CustomerViewSet, basename='customer')

# Nested routes for restaurants
restaurants_router = DefaultRouter()
restaurants_router.register(r'menu-items', views.MenuItemViewSet, basename='restaurant-menu-items')
restaurants_router.register(r'combos', views.ComboViewSet, basename='restaurant-combos')

urlpatterns = [
    path('', include(router.urls)),
    path('restaurants/<int:restaurant_pk>/', include(restaurants_router.urls)),
    path('orders/', views.OrderViewSet.as_view({'get': 'list', 'post': 'create'}), name='order-list'),
    path('orders/<int:pk>/', views.OrderViewSet.as_view({
        'get': 'retrieve',
        'put': 'update',
        'patch': 'partial_update',
        'delete': 'destroy'
    }), name='order-detail'),
    path('feedback/', views.FeedbackViewSet.as_view({'get': 'list', 'post': 'create'}), name='feedback-list'),
    path('feedback/<int:pk>/', views.FeedbackViewSet.as_view({
        'get': 'retrieve',
        'put': 'update',
        'patch': 'partial_update',
        'delete': 'destroy'
    }), name='feedback-detail'),
]