from django.db import models
# from django.contrib.auth.base_user import AbstractBaseUser
from django.contrib.auth.validators import UnicodeUsernameValidator
from django.core.cache import cache

from django.utils.translation import gettext_lazy as _
from django.utils.text import camel_case_to_spaces
from core.http import get_client_ip
from django.utils import timezone


class CustomForeignKey(models.ForeignKey):
    """
    Custom ForeginKey
    custom foreginkey for created_by and created_at
    auto set related names
    """

    def contribute_to_class(self, cls, *args, **kwargs):
        super().contribute_to_class(cls, *args, **kwargs)
        related_name = self.remote_field.related_name
        if not cls._meta.abstract and related_name:
            underscore_name = camel_case_to_spaces(cls.__name__).replace(" ", "_")
            self.remote_field.related_name = related_name.format(
                underscore_name=underscore_name
            )


class BaseModel(models.Model):
    created_at = models.DateTimeField(default=timezone.now, editable=False, db_index=True)
    updated_at = models.DateTimeField(auto_now=True, db_index=True)
    is_deleted = models.BooleanField(default=False, db_index=True)

    class Meta:
        abstract = True


class AnalyticsBaseModel(models.Model):
    """
    Analytics Base Model
    methods:
        - sey_view: plus view to object and cache ip and object_id with action in memcache for 10 minutes
        - set_like: plus like to object and cache ip and object_id with action in memcache for 60 minutes
        - set_dislike: plus dislike in object and cache ip and object_id with action in memcache for 60 minutes
    """

    view_count = models.IntegerField(_("view count"), default=0, blank=True)
    like_count = models.IntegerField(_("like count"), default=0, blank=True)
    dislike_count = models.IntegerField(_("dislike count"), default=0, blank=True)

    class Meta:
        abstract = True

    @property
    def _key(self):
        """
        Returns cached key
        """
        return "%s_%s_%s" % (self._meta.app_label, self._meta.model_name, self.id)

    def set_view(self, request, force=False):
        # set view per ip
        ip = get_client_ip(request)
        key = "av_%s_%s" % (self._key, ip)
        if force or not cache.get(key):
            # its force or cache is not set
            self.view_count += 1
            self.save()
            cache.set(key, True, 60 * 10)
            return True

        return False

    def set_like(self, request, force=False):
        # set like per ip
        ip = get_client_ip(request)
        key = "al_%s_%s" % (self._key, ip)
        if force or not cache.get(key):
            # its force or cache is not set
            self.like_count += 1
            self.save()
            cache.set(key, True, 60 * 60)
            return True

        return False

    def set_dislike(self, request, force=False):
        # set dislike per ip
        ip = get_client_ip(request)
        key = "dl_%s_%s" % (self._key, ip)
        if force or not cache.get(key):
            # its force or cache is not set
            self.dislike_count += 1
            self.save()
            cache.set(key, True, 60 * 60)
            return True

        return False
