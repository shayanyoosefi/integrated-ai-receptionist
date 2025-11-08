import csv
import os
from django.db import migrations
from django.conf import settings
from django.contrib.auth import get_user_model

def import_csv_data(apps, schema_editor):
    Restaurant = apps.get_model('restaurant', 'Restaurant')
    MenuItem = apps.get_model('restaurant', 'MenuItem')
    Customer = apps.get_model('restaurant', 'Customer')
    Order = apps.get_model('restaurant', 'Order')
    Feedback = apps.get_model('restaurant', 'Feedback')
    User = get_user_model()

    csv_dir = os.path.join(settings.BASE_DIR, '..', 'frontend', 'data')

    # Import restaurants
    with open(os.path.join(csv_dir, 'restaurants.csv'), 'r') as file:
        reader = csv.DictReader(file)
        for row in reader:
            owner = User.objects.create_user(
                email=f"owner_{row['id']}@example.com",
                password="password123",
                is_active=True
            )
            Restaurant.objects.create(
                id=row['id'],
                name=row['name'],
                description=row.get('description', ''),
                address=row['address'],
                phone=row['phone'],
                owner=owner
            )

    # Import menu items
    with open(os.path.join(csv_dir, 'menu_items.csv'), 'r') as file:
        reader = csv.DictReader(file)
        for row in reader:
            MenuItem.objects.create(
                restaurant_id=row['restaurant_id'],
                name=row['name'],
                description=row.get('description', ''),
                price=float(row['price']),
                category=row['category']
            )

    # Import customers
    with open(os.path.join(csv_dir, 'customers.csv'), 'r') as file:
        reader = csv.DictReader(file)
        for row in reader:
            user = User.objects.create_user(
                email=row['email'],
                password="password123",
                is_active=True
            )
            Customer.objects.create(
                user=user,
                phone=row['phone'],
                address=row.get('address', '')
            )

    # Import orders
    with open(os.path.join(csv_dir, 'orders.csv'), 'r') as file:
        reader = csv.DictReader(file)
        for row in reader:
            Order.objects.create(
                id=row['id'],
                customer_id=row['customer_id'],
                restaurant_id=row['restaurant_id'],
                total_amount=float(row['total_amount']),
                status=row['status'],
                notes=row.get('notes', ''),
                delivery_address=row.get('delivery_address', '')
            )

    # Import feedbacks
    with open(os.path.join(csv_dir, 'feedbacks.csv'), 'r') as file:
        reader = csv.DictReader(file)
        for row in reader:
            Feedback.objects.create(
                order_id=row['order_id'],
                rating=int(row['rating']),
                comment=row.get('comment', ''),
                customer_id=row['customer_id'],
                restaurant_id=row['restaurant_id']
            )

class Migration(migrations.Migration):
    dependencies = [
        ('restaurant', '0001_initial'),
        ('accounts', '0001_initial'),
    ]

    operations = [
        migrations.RunPython(import_csv_data),
    ]