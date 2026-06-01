import requests

data = {
    "cursor_score": "1.780208673930005E9",
    "num": 35,
    "refresh_type": 3,
    "note_index": 99,
    "unread_begin_note_id": "",
    "unread_end_note_id": "",
    "unread_note_count": 0,
    "category": "homefeed_recommend",
    "search_key": "",
    "need_num": 10,
    "image_formats": [
        "jpg",
        "webp",
        "avif"
    ],
    "need_filter_image": False
}

res = requests.post("http://127.0.0.1:3000/get_info", json={"e":"/api/sns/web/v1/homefeed","a":data}).json()
print(res)