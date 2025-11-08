from django.core.files.uploadedfile import TemporaryUploadedFile, InMemoryUploadedFile

def get_temporary_content(f: TemporaryUploadedFile) -> InMemoryUploadedFile:
    file = f.open('rb')
    return file
