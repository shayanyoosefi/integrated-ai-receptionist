from rest_framework import serializers
from .models import User

class LoginWithPasswordSerializer(serializers.Serializer):
    username = serializers.CharField(required=True)
    password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})


class CustomerSerializer(serializers.ModelSerializer):
    full_name = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'full_name', 'email']

    def get_full_name(self, obj):
        # Use the property we defined in the User model
        return obj.full_name or obj.username
    

class UserRoleSerializer(serializers.ModelSerializer):
    roles = serializers.SlugRelatedField(
        many=True,
        read_only=True,
        slug_field="name"
    )
    customer_of_full_name = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ["id", "username", "first_name", "last_name", "roles", "customer_of_full_name"]

    def get_customer_of_full_name(self, obj):
        if obj.has_role("Client") and obj.customer_of:
            return obj.customer_of.full_name
        return None