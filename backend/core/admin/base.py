from django.contrib import admin
from django.contrib.admin import ModelAdmin
from jet.admin import CompactInline

from . import mixins


class BaseAdmin(
    mixins.NewReadOnlyFieldsMixin,
    mixins.ClickableMixin,
    mixins.EditInlineButton,
    mixins.IconMixin,
    mixins.SetSlugModelAdminMixin,
    mixins.AllRawIdFieldsMixin,
    ModelAdmin
):
    date_hierarchy = 'created_at'
    new_read_only_fields = ['slug', ]
    exclude = ['updated_by', 'created_by', 'created_at']


class BaseAdminWithoutRaw(
    mixins.NewReadOnlyFieldsMixin,
    mixins.ClickableMixin,
    mixins.EditInlineButton,
    mixins.IconMixin,
    mixins.SetSlugModelAdminMixin,
    ModelAdmin
):
    date_hierarchy = 'created_at'
    new_read_only_fields = ['slug', ]
    exclude = ['updated_by', 'created_by', 'created_at']


class BaseStackedInline(admin.StackedInline):
    extra = 0
    exclude = ('is_visible', 'created_at', 'updated_at', 'created_by', 'updated_by')


class BaseTabularInline(admin.TabularInline):
    extra = 0
    exclude = ('is_visible', 'created_at', 'updated_at', 'created_by', 'updated_by')


class BaseCompactInline(CompactInline):
    extra = 0
    exclude = ('is_visible', 'created_at', 'updated_at', 'created_by', 'updated_by')


class InvoiceBaseAdmin(BaseAdmin):
    exclude = (
        "pay_method", "check_no", "due_date",)
    change_form_template = "admin/invoice_change_form.html"

    def total_in_lbl(self, obj):
        return str(obj.total_in_price) + " " + str(obj.currency)

    def total_cost_lbl(self, obj):
        return str(obj.total_cost) + " " + str(obj.currency)

    def total_discount_lbl(self, obj):
        return str(obj.total_discount) + " " + str(obj.currency)

    def total_postal_cost_lbl(self, obj):
        return str(obj.total_postal_cost) + " " + str(obj.currency)

    def net_amount_lbl(self, obj):
        return str(obj.net_amount) + " " + str(obj.currency)

    def digital_tax_amount_lbl(self, obj):
        return str(obj.digital_tax_amount) + " " + str(obj.currency)

    def paper_tax_amount_lbl(self, obj):
        return str(obj.paper_tax_amount) + " " + str(obj.currency)

    def discount_percent_lbl(self, obj):
        return str(obj.discount_percent) + " %"

    def digital_tax_lbl(self, obj):
        return str(obj.digital_tax) + " %"

    def paper_tax_lbl(self, obj):
        return str(obj.digital_tax) + " %"

    fieldsets = (
        (None, {
            "fields": (
                'status',
                'user',
                'order_number',
                'invoice_address',
                'currency',
                'total_in_lbl',
                'total_cost_lbl',
                'discount_percent_lbl',
                'total_discount_lbl',
                'total_postal_cost_lbl',
                'net_amount_lbl',
            ),
        }),
        ("Tax info", {
            'fields': (
                'digital_tax_lbl',
                'paper_tax_lbl',
                'digital_tax_amount_lbl',
                'paper_tax_amount_lbl',
            )
        }),
        ("Fdt info", {
            'fields': (
                'is_for_fdt', 'fdt_id',
            )
        }),
        ("Changes log", {
            'fields': (
                'date', 'updated_by', 'created_by', 'created_at',
            )
        })
    )

    new_read_only_fields = ['user', 'order_number', 'invoice_address', 'currency', 'total_in_price', 'total_cost',
                            'discount_percent', 'total_discount', 'total_postal_cost', 'net_amount', 'to_be_paid',
                            'view_birth_date', 'date', 'updated_by', 'slug', 'created_by', 'created_at']
    readonly_fields = (
        'user', 'order_number', 'invoice_address', 'currency', 'total_in_lbl', 'total_cost_lbl', 'discount_percent_lbl',
        'total_discount_lbl', 'total_postal_cost_lbl', 'net_amount_lbl', 'to_be_paid', 'date', 'digital_tax_lbl',
        'paper_tax_lbl',
        'digital_tax_amount_lbl',
        'paper_tax_amount_lbl',)
