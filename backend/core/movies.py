import os

from moviepy.editor import VideoFileClip

def get_duration(file):
    if os.path.isfile(file):
        clip = VideoFileClip(file)
        return clip.duration
    return 0
