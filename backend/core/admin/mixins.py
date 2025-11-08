from django.urls import reverse
from django.utils.safestring import mark_safe
from django.utils.translation import gettext_lazy as _
from django.shortcuts import HttpResponseRedirect
from django.db.models import ForeignKey, OneToOneField


class NewReadOnlyFieldsMixin:
    new_read_only_fields = []

    def get_readonly_fields(self, request, obj=None):
        # add new read_ony fields to current read only fields
        model_fields = [field.name for field in self.model._meta.fields]
        for field in self.new_read_only_fields:
            if field in model_fields and field not in self.readonly_fields:
                self.readonly_fields += (field,)

        return super().get_readonly_fields(request, obj=obj)


class ClickableMixin:
    def __init__(self, model, admin_site):
        for name in self.list_display:
            if name.startswith('get_clickable_'):
                field_name = name.split('get_clickable_')[1]
                class Func:
                    def __init__(self, field_name):
                        self.field_name = field_name
                    def __call__(self, obj):
                        field = getattr(obj, self.field_name, None)
                        for f in obj._meta.fields:
                            model = getattr(f, 'related_model', None)
                            if model == field.__class__:
                                # func.short_description = _(model._meta.verbose_name)
                                url = reverse(f'admin:{model._meta.app_label}_{model._meta.model_name}_change', args=(field.pk,))
                                html_code = '<a href="%s">%s</a>' % (url, field)
                                return mark_safe(html_code)
                func = Func(field_name=field_name)
                func.short_description = _(field_name)
                setattr(self, name, func)

        super().__init__(model, admin_site)


class EditInlineButton:
    list_display_links = ('edit_button',)

    def get_list_display(self, request):
        # add show button in all list_displays
        defaults_first = ('pk',)
        defaults_last = ('edit_button', )
        _super = super().get_list_display(request)
        return defaults_first + tuple(_super) + defaults_last

    def edit_button(self, obj):
        """
        Returns html show button
        """
        return mark_safe(
            '<button type="button" class="button">Edit</button>'
            )

    edit_button.short_description = "Edit"



class IconMixin:
    def icon_as_img(self, obj):
        """
        Returns object icon in html img tag
        """
        if obj.icon:

            return mark_safe(f"<img src='{obj.icon.url}'  style='width: 30px; height: 30px; border-radius: 50%' />")
        return None

    icon_as_img.short_description= 'icon'


class SinglePageModelAdminMixin:
    def changelist_view(self, request, extra_context=None):
        if self.has_add_permission(request):
            return HttpResponseRedirect('add/')
        pk = self.model.objects.last().pk
        return HttpResponseRedirect('%s/change' % pk)

    def has_add_permission(self, request):
        return  not self.model.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


class SetSlugModelAdminMixin:
    def save_model(self, request, obj, form, change):
        if hasattr(obj, 'set_slug'):
            obj.set_slug()
        return super().save_model(request, obj, form, change)


class CountVerboseNameMixin:
    def update_verbose_name_plural(self):
        raise NotImplementedError

    @property
    def opts(self):
        if hasattr(self, '_opts'):
            self.update_verbose_name_plural()
            return self._opts
        if "_meta" in self.model:
            self._opts = self.model._meta
        self.update_verbose_name_plural()
        return self._opts

    @opts.setter
    def opts(self, options):
        self._opts = options


class AllRawIdFieldsMixin:
    def __init__(self, model, admin_site):
        self.raw_id_fields = self.setup_raw_id_fields(model)
        super().__init__(model, admin_site)
    
    def setup_raw_id_fields(self, model):
        return tuple(
            f.name
            for f in model._meta.get_fields()
            if isinstance(f, ForeignKey) or isinstance(f, OneToOneField)
        )
