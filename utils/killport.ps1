param(
    [string]$Port
)

# 1. 检查是否输入了端口号
if ([string]::IsNullOrEmpty($Port)) {
    Write-Host "[错误] 请指定要释放的端口号！" -ForegroundColor Red
    Write-Host "使用方法: .\killport.ps1 3000" -ForegroundColor Yellow
    Exit
}

Write-Host "正在检查端口 $Port ..." -ForegroundColor Cyan

# 2. 获取占用该端口的进程 ID (PID)
$Processes = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue

if ($Processes) {
    # 过滤出唯一的 PID 列表
    $UniquePids = $Processes.OwningProcess | Select-Object -Unique
    
    # 遍历每个进程 ID 并结束进程（这里换成了 $P，避开系统只读变量 $PID）
    foreach ($P in $UniquePids) {
        $ProcName = (Get-Process -Id $P -ErrorAction SilentlyContinue).ProcessName
        Write-Host "正在结束进程: $ProcName (PID: $P)..." -ForegroundColor Yellow
        Stop-Process -Id $P -Force
    }
    Write-Host "成功释放端口 $Port。" -ForegroundColor Green
} else {
    Write-Host "没有发现占用端口 $Port 的进程。" -ForegroundColor Gray
}