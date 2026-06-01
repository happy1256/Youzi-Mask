import subprocess,os
import requests,json,time,re

# 为了更好的过检测，本框架不支持 execjs 运行
# python调用nodejs,请在 run.js设置 IS_OPEN_SERVER = true 并运行
# 遇到 端口被占用请运行 utils/killport.ps1 3000  或改端口启动
# 因为 express 不是热更新，每次修改 nodejs代码需要重启服务


