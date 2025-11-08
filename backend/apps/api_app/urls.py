from django.urls import path, include


urlpatterns = [
    path('account/', include('apps.accounts.urls.api')),
    path("calls/", include("apps.calls.urls")),
]