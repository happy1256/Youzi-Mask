import subprocess
from functools import partial
subprocess.Popen =partial(subprocess.Popen,encoding="utf-8")
import requests,execjs,json, time,re

with open("./run.js","r",encoding="utf-8") as f:
    js = f.read()
    ctx = execjs.compile(js)

import urllib.parse
url = 'https://www.douyin.com/user/MS4wLjABAAAAhRrAznRjSkISnt8iGt4o30kj8fBqMM2be0Vn5w_1ufaHU-wwIWVXENymt3bHCqu5'

def get_info(url):
    match = re.search(r"/user/([^/?#]+)", url)
    user_id = match.group(1)
    a_bogus = ctx.call('get_a_bogus', url)

    headers = {
        "accept": "application/json, text/plain, */*",
        "accept-language": "zh-CN,zh;q=0.9",
        "cache-control": "no-cache",
        "origin": "https://www.douyin.com",
        "pragma": "no-cache",
        "priority": "u=1, i",
        "referer": "https://www.douyin.com/",
        "sec-ch-ua": "\"Chromium\";v=\"148\", \"Google Chrome\";v=\"148\", \"Not/A)Brand\";v=\"99\"",
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": "\"Windows\"",
        "sec-fetch-dest": "empty",
        "sec-fetch-mode": "cors",
        "sec-fetch-site": "same-site",
        "uifid": "e8af8eec168e6006bb749042c72c8d2abad7941d853b8500624783ee98d61da60d6fb57a5ed945102bd8085161dc1373c3ac84bf00e3adf76860282313aa9df30e2dce8aa30ccf10d5241010a9edb9c4809696175adb986e3dc329fd463500ef6e88ac7bf61c2d437f0700d720f79b2f14c60a0fd40d3efe3459c229f6a251eee8bb1f95f2b9702d9863914fa25813355370411f6464a84d59c933907a432592",
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36"
    }
    cookies = {
        "hevc_supported": "true",
        "is_support_rtm_web_ts": "1",
        "live_use_vvc": "%22false%22",
        "webcast_local_quality": "ld",
        "bd_ticket_guard_client_web_domain": "2",
        "passport_csrf_token": "c08a90c30726e3b6a82c5c5ef5c749bf",
        "passport_csrf_token_default": "c08a90c30726e3b6a82c5c5ef5c749bf",
        "enter_pc_once": "1",
        "UIFID_TEMP": "e8af8eec168e6006bb749042c72c8d2abad7941d853b8500624783ee98d61da6ccf35ad229ab42c9281e774d8e4186fecb1c6f389a0c8fa4b44519fd1c1c436b35b951a21a3ec86e0a61754d4128f82e",
        "is_dash_user": "1",
        "UIFID": "e8af8eec168e6006bb749042c72c8d2abad7941d853b8500624783ee98d61da60d6fb57a5ed945102bd8085161dc1373c3ac84bf00e3adf76860282313aa9df30e2dce8aa30ccf10d5241010a9edb9c4809696175adb986e3dc329fd463500ef6e88ac7bf61c2d437f0700d720f79b2f14c60a0fd40d3efe3459c229f6a251eee8bb1f95f2b9702d9863914fa25813355370411f6464a84d59c933907a432592",
        "webcast_leading_last_show_time": "1778462192982",
        "webcast_leading_total_show_times": "6",
        "__live_version__": "%221.1.5.1831%22",
        "LivePausePop": "%22%257B%2522todayCount%2522%253A1%252C%2522closeNum%2522%253A1%252C%2522todayShowRoom%2522%253A%25227638422904824220451%2522%252C%2522lastTimer%2522%253A1778476083992%257D%22",
        "live_debug_info": "%7B%22roomId%22%3A%227638432844179720995%22%2C%22resolution%22%3A%7B%22width%22%3A960%2C%22height%22%3A540%7D%2C%22fps%22%3A165%2C%22audioDataRate%22%3A48000%2C%22speed%22%3A%7B%22type%22%3A%22flv_prop_speed%22%2C%22demuxFrames%22%3A1487%2C%22decodeFrames%22%3A1441%2C%22decodedFrames%22%3A1439%2C%22renderFrames%22%3A1430%2C%22totalByteSize%22%3A5886804%2C%22currentSpeed%22%3A93%2C%22avgSpeed%22%3A744000%2C%22recentSpeed%22%3A560000%7D%2C%22droppedFrames%22%3A0%2C%22totalFrames%22%3A1513%2C%22videoBuffer%22%3A%5B%5D%2C%22src%22%3A%22https%3A%2F%2Fpull-q5.douyincdn.com%2Fthirdgame%2Fstream-695811265860207422_hiqld5.flv%3Fexpire%3D1779085629%26sign%3Dc0bb670dc99c216027dd20d5020e290e%26volcSecret%3Dc0bb670dc99c216027dd20d5020e290e%26volcTime%3D1779085629%26exp_hrchy%3Dh1%26neq%3D1%26arch_hrchy%3Dh1%26major_anchor_level%3Dcommon%26unique_id%3Dstream-695811265860207422_830_flv_hiqld5%26t_id%3D037-202605111427094D1D1E04D209C8352752-2TIKUQ%26biz_quality%3Dld%26biz_protocol%3Dflv%22%2C%22linkmicInfo%22%3A%7B%22uiLayout%22%3A0%2C%22playModes%22%3A%5B%5D%2C%22allDevices%22%3A%22%E8%BF%9E%E7%BA%BF%E8%AE%BE%E5%A4%87%EF%BC%9A%E7%94%B3%E8%AF%B7%E8%BF%9E%E7%BA%BF%E5%90%8E%E6%89%8D%E8%8E%B7%E5%8F%96%22%2C%22audioInputs%22%3A%5B%5D%2C%22videoInputs%22%3A%5B%5D%7D%2C%22href%22%3A%22https%3A%2F%2Flive.douyin.com%2F141199190413%3Fanchor_id%3D4191818677759543%26is_vs%3D0%26vs_ep_group_id%3D%26vs_episode_id%3D%26vs_episode_stage%3D%26vs_season_id%3D%22%7D",
        "SEARCH_UN_LOGIN_PV_CURR_DAY": "%7B%22date%22%3A1778827500277%2C%22count%22%3A4%7D",
        "my_rd": "2",
        "download_guide": "%223%2F20260515%2F0%22",
        "strategyABtestKey": "%221779082977.268%22",
        "volume_info": "%7B%22isUserMute%22%3Afalse%2C%22isMute%22%3Atrue%2C%22volume%22%3A0.5%7D",
        "passport_mfa_token": "Cjd7zgmpIWkmDW5EbRu3zALCGVyLSRBp8f%2BtSHx0SR8DcDZASoFZIVoOqBugr3F56Bnzd33mEDd6GkoKPAAAAAAAAAAAAABQb%2BFGDgitJGy3cVcLoEXBcS%2BUNOOPkphe2B8FjEWAVyN5b9A5o4nul1UQLB%2FnhpeJeBDX45EOGPax0WwgAiIBA573Wa0%3D",
        "d_ticket": "7b89e0e7c713323c7db8d9adb1bd56a01b0b6",
        "passport_assist_user": "CkELtZpL6kT4d6qY5-7y5-im9ADDWKjuYP6ocod4_N5Tx4puNwctAipdhvJZYlXHViCUT0Wj0ENo3u5bHqh1rug9CRpKCjwAAAAAAAAAAAAAUG_G11-cbFjUxfGGFBCL36Ve8OCjz3CM5oL3dfN-tZSSrmPgbkMborPDBSBxTTxdegIQnuORDhiJr9ZUIAEiAQPVAycx",
        "n_mh": "k6bOyuRyhw4IXVF6DLR1akreJWnPS93d-NyGLgPx1Ms",
        "sid_guard": "b0aa2976dc76688955e3fd1f4b43002c%7C1779089527%7C5184000%7CFri%2C+17-Jul-2026+07%3A32%3A07+GMT",
        "uid_tt": "509a62843be41ef07097704dfb146b31",
        "uid_tt_ss": "509a62843be41ef07097704dfb146b31",
        "sid_tt": "b0aa2976dc76688955e3fd1f4b43002c",
        "sessionid": "b0aa2976dc76688955e3fd1f4b43002c",
        "sessionid_ss": "b0aa2976dc76688955e3fd1f4b43002c",
        "session_tlb_tag": "sttt%7C7%7CsKopdtx2aIlV4_0fS0MALP________-6YPDU2nnAZeFvLdXDQwkiDB98r2zp4gaANTbxTM-uk8U%3D",
        "is_staff_user": "false",
        "has_biz_token": "false",
        "sid_ucp_v1": "1.0.0-KGZkMTFhN2RlYmZkM2RjMTU5OTkyMThmYWQzYWUyYTBkNzM1M2U5YzIKIQj-3cCP343cBhD3gKvQBhjvMSAMMJTE_IYGOAdA9AdIBBoCbHEiIGIwYWEyOTc2ZGM3NjY4ODk1NWUzZmQxZjRiNDMwMDJj",
        "ssid_ucp_v1": "1.0.0-KGZkMTFhN2RlYmZkM2RjMTU5OTkyMThmYWQzYWUyYTBkNzM1M2U5YzIKIQj-3cCP343cBhD3gKvQBhjvMSAMMJTE_IYGOAdA9AdIBBoCbHEiIGIwYWEyOTc2ZGM3NjY4ODk1NWUzZmQxZjRiNDMwMDJj",
        "_bd_ticket_crypt_cookie": "66023bd4506701d7f3aabc05d5be1191",
        "__security_mc_1_s_sdk_sign_data_key_web_protect": "03a32d77-4187-9133",
        "__security_mc_1_s_sdk_cert_key": "b3ec68dd-4c64-b192",
        "__security_mc_1_s_sdk_crypt_sdk": "429f913b-4fd4-876a",
        "__security_server_data_status": "1",
        "login_time": "1779089528320",
        "SelfTabRedDotControl": "%5B%7B%22id%22%3A%227340228573682206755%22%2C%22u%22%3A743%2C%22c%22%3A0%7D%2C%7B%22id%22%3A%227621207882855352354%22%2C%22u%22%3A40%2C%22c%22%3A0%7D%2C%7B%22id%22%3A%227628749768370522166%22%2C%22u%22%3A35%2C%22c%22%3A0%7D%2C%7B%22id%22%3A%227585165478180915209%22%2C%22u%22%3A44%2C%22c%22%3A0%7D%2C%7B%22id%22%3A%227542008678845515827%22%2C%22u%22%3A27%2C%22c%22%3A0%7D%2C%7B%22id%22%3A%227610828774338201643%22%2C%22u%22%3A4%2C%22c%22%3A0%7D%5D",
        "ttwid": "1%7C0nc-TwGHS_0Idxr8PRz8KYNXMnVcpg1HAmqWNoQNZKw%7C1779089531%7Cb05a2624d1b419f813e8676eb1cdffa63a5c40cef53cafadda6c80e1c88e3e76",
        "publish_badge_show_info": "%220%2C0%2C0%2C1779089534739%22",
        "stream_recommend_feed_params": "%22%7B%5C%22cookie_enabled%5C%22%3Atrue%2C%5C%22screen_width%5C%22%3A2560%2C%5C%22screen_height%5C%22%3A1440%2C%5C%22browser_online%5C%22%3Atrue%2C%5C%22cpu_core_num%5C%22%3A16%2C%5C%22device_memory%5C%22%3A16%2C%5C%22downlink%5C%22%3A10%2C%5C%22effective_type%5C%22%3A%5C%224g%5C%22%2C%5C%22round_trip_time%5C%22%3A100%7D%22",
        "FOLLOW_LIVE_POINT_INFO": "%22MS4wLjABAAAA00LbtBbrkGOCv47JlJtbMWNb1_eVwQw9xwZGhQQ6ufMjguojYvdumb8i_CylUPgU%2F1779120000000%2F0%2F0%2F1779093331615%22",
        "FOLLOW_NUMBER_YELLOW_POINT_INFO": "%22MS4wLjABAAAA00LbtBbrkGOCv47JlJtbMWNb1_eVwQw9xwZGhQQ6ufMjguojYvdumb8i_CylUPgU%2F1779120000000%2F0%2F1779092805014%2F0%22",
        "biz_trace_id": "e99b7f52",
        "IsDouyinActive": "true",
        "home_can_add_dy_2_desktop": "%220%22",
        "odin_tt": "f869afa230ac5cc25b911c9b75e32ef9c6d1ed4d20063b6ac62637f372a428d08f5e878669b9b0271e4d98356739101fc109b8288fac52ea962fc2dadf4d33aa",
        "bd_ticket_guard_client_data": "eyJiZC10aWNrZXQtZ3VhcmQtdmVyc2lvbiI6MiwiYmQtdGlja2V0LWd1YXJkLWl0ZXJhdGlvbi12ZXJzaW9uIjoxLCJiZC10aWNrZXQtZ3VhcmQtcmVlLXB1YmxpYy1rZXkiOiJCQUsyWmgwV0hIOTh3dFU3R25NdElXMzZkOGkwY1k5cmlYaUNrR1VZM3pPUGxYYllMQTdiK3NFQnZJVWNLNXp1S0N0Y3N5ZCtLMTl2dGtjaW0wcDFIUEU9IiwiYmQtdGlja2V0LWd1YXJkLXdlYi12ZXJzaW9uIjoyfQ%3D%3D",
        "bd_ticket_guard_client_data_v2": "eyJyZWVfcHVibGljX2tleSI6IkJBSzJaaDBXSEg5OHd0VTdHbk10SVczNmQ4aTBjWTlyaVhpQ2tHVVkzek9QbFhiWUxBN2Irc0VCdklVY0s1enVLQ3Rjc3lkK0sxOXZ0a2NpbTBwMUhQRT0iLCJ0c19zaWduIjoidHMuMi5jNTZmMDcwYTAyZWM1MDBjOTdhNjVhNTM0ZGJjNWIyYTE3YTJhY2RiNTc2NjEzNzk2ZDZlNjkyMWNiMDI2OTgxYzRmYmU4N2QyMzE5Y2YwNTMxODYyNGNlZGExNDkxMWNhNDA2ZGVkYmViZWRkYjJlMzBmY2U4ZDRmYTAyNTc1ZCIsInJlcV9jb250ZW50Ijoic2VjX3RzIiwicmVxX3NpZ24iOiJpU2lmZ0grSmR6YXpmVUE4K2w5TVhwRzcrck4zTnU3OXBTSWRkenUxR2pFPSIsInNlY190cyI6IiNTVGViK05IWUFVcldOTXFjZTFBeE92NHlFTGp1UkVyOUVLL1JVM0JTaFE1ZXp0MjNwazRRUUlReDdaZWMifQ%3D%3D"
    }
    url = "https://www-hj.douyin.com/aweme/v1/web/aweme/post/"
    params = {
        "device_platform": "webapp",
        "aid": "6383",
        "channel": "channel_pc_web",
        "sec_user_id": user_id,
        "max_cursor": f"{time.time()}",
        "locate_query": "false",
        "show_live_replay_strategy": "1",
        "need_time_list": "1",
        "time_list_query": "0",
        "whale_cut_token": "",
        "cut_version": "1",
        "count": "18",
        "publish_video_strategy_type": "2",
        "from_user_page": "1",
        "update_version_code": "170400",
        "pc_client_type": "1",
        "pc_libra_divert": "Windows",
        "support_h265": "1",
        "support_dash": "1",
        "cpu_core_num": "16",
        "version_code": "290100",
        "version_name": "29.1.0",
        "cookie_enabled": "true",
        "screen_width": "2560",
        "screen_height": "1440",
        "browser_language": "zh-CN",
        "browser_platform": "Win32",
        "browser_name": "Chrome",
        "browser_version": "148.0.0.0",
        "browser_online": "true",
        "engine_name": "Blink",
        "engine_version": "148.0.0.0",
        "os_name": "Windows",
        "os_version": "10",
        "device_memory": "16",
        "platform": "PC",
        "downlink": "10",
        "effective_type": "4g",
        "round_trip_time": "100",
        "webid": "7637122968241767972",
        "uifid": "e8af8eec168e6006bb749042c72c8d2abad7941d853b8500624783ee98d61da60d6fb57a5ed945102bd8085161dc1373c3ac84bf00e3adf76860282313aa9df30e2dce8aa30ccf10d5241010a9edb9c4809696175adb986e3dc329fd463500ef6e88ac7bf61c2d437f0700d720f79b2f14c60a0fd40d3efe3459c229f6a251eee8bb1f95f2b9702d9863914fa25813355370411f6464a84d59c933907a432592",
        "msToken": "iMDf38Tfa9qiaxKoDSwCx146Nqtbv2TkIWL131hpIXvd_kvVj5B9LPVtJ8rbQyu9qCVTi_5ly9VpJQzGfxTdwjj2AnpGlqOA8YvNyb9L47-o7EGFHVAXuMkDJ8qJcch76jFzjm0ZiWCH2vj5tx6SoPK2FI1e-eKNy9L10fDFAnBNfa2jFFiXMQ==",
        "a_bogus": a_bogus,
        "verifyFp": "verify_moy2a7zv_gjlrLTCF_5Uk8_4dJe_B82E_kyA51kZNF2Vj",
        "fp": "verify_moy2a7zv_gjlrLTCF_5Uk8_4dJe_B82E_kyA51kZNF2Vj"
    }
    encoded_params_string = urllib.parse.urlencode(params)
    url = url + "?" + encoded_params_string
    response = requests.get(url, headers=headers, cookies=cookies, params=params)
    print( response)
    print(response.text)


for i in range(1,5):
    get_info('https://www.douyin.com/user/MS4wLjABAAAAhRrAznRjSkISnt8iGt4o30kj8fBqMM2be0Vn5w_1ufaHU-wwIWVXENymt3bHCqu5')
