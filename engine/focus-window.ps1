# Bring the window whose title starts with $Title to the front and really click empty page at $X,$Y,
# so the keyboard goes to the page and not the address bar. Fails if another window is in front.
param([string]$Title, [int]$X, [int]$Y)
Add-Type @'
using System; using System.Text; using System.Runtime.InteropServices;
public class F {
[DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
[DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
[DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out R r);
[DllImport("user32.dll")] public static extern bool SetCursorPos(int x, int y);
[DllImport("user32.dll")] public static extern void mouse_event(uint f, uint x, uint y, uint d, IntPtr e);
public struct R { public int L, T, Rt, B; } }
'@
$null = (New-Object -ComObject WScript.Shell).AppActivate($Title)
Start-Sleep -Milliseconds 500
$h = [F]::GetForegroundWindow(); $s = New-Object Text.StringBuilder 300; $null = [F]::GetWindowText($h, $s, 300)
$r = New-Object F+R; $null = [F]::GetWindowRect($h, [ref]$r)
# The clean window hangs 8 px off the left edge at the top; the owner's own Chrome does not match both.
if (-not $s.ToString().StartsWith($Title) -or $r.T -ne 0 -or $r.L -gt 0) { Write-Error 'the recording window is not in front'; exit 1 }
$null = [F]::SetCursorPos($X, $Y); [F]::mouse_event(2,0,0,0,[IntPtr]::Zero); [F]::mouse_event(4,0,0,0,[IntPtr]::Zero)
