from django.urls import path
from apps.accounts import api_views
from apps.accounts.views import CustomerListView, UserRolesView

urlpatterns = [
    path('login-with-password/', api_views.LoginWithPasswordView.as_view(), name='login-with-password'),
    path('change-password/', api_views.change_password, name='change-password'),
    path('request-reset-password/', api_views.request_password_reset, name='request-reset-password'),
    path('reset-password/', api_views.reset_password, name='reset-password'),
    path('logout/', api_views.AuthView.as_view({'post': 'logout'}), name='logout'),
    path("customers/", CustomerListView.as_view(), name="customer-list"),
    path("roles/", UserRolesView.as_view(), name="user-roles"),
]
