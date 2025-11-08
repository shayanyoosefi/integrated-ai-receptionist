from django.forms import FileField
from .widgets import AjaxFileUpload


class AjaxFileField(FileField):
    widget = AjaxFileUpload
