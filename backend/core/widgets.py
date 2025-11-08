import time
from django.forms.widgets import FileInput, Widget, formats
from django.template import loader
from django.utils.safestring import mark_safe
from datetime import date, datetime
import pytz


class DateTimePicker(Widget):
    template_name = "admin/widgets/date_picker.html"

    def get_context(self, name, value, attrs=None):
        mode = "datetime"
        if isinstance(value, str):
            ms = value
        elif value:
            ms = value.timestamp() * 1000
        else:
            ms = None
        return {
            "widget": {
                "name": name,
                "value": ms,
                "mode": mode,
            }
        }

    def render(self, name, value, attrs=None, *args, **kwargs):
        context = self.get_context(name, value, attrs)
        template = loader.get_template(self.template_name).render(context)
        return mark_safe(template)


class DatePicker(Widget):
    template_name = "admin/widgets/date_picker.html"

    def get_context(self, name, value, attrs=None):
        mode = "date"
        if isinstance(value, str):
            ms = value
        elif value:
            value = datetime(year=value.year, month=value.month, day=value.day, hour=0, minute=0, second=0)
            ms = value.timestamp() * 1000
        else:
            ms = None
        return {"widget": {"name": name, "value": ms, "mode": mode}}

    def render(self, name, value, attrs=None, *args, **kwargs):
        context = self.get_context(name, value, attrs)
        template = loader.get_template(self.template_name).render(context)
        return mark_safe(template)


class AjaxFileUpload(FileInput):
    template_name = "admin/widgets/ajax_file_upload.html"

    def get_context(self, name, value, attrs=None):
        return {
            "widget": {
                "name": name,
                "value": value,
            }
        }

    def render(self, name, value, attrs=None, *args, **kwargs):
        context = self.get_context(name, value, attrs)
        template = loader.get_template(self.template_name).render(context)
        return mark_safe(template)
