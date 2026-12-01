/* Cấu hình công khai của trang gateway. Không chứa bí mật, dữ liệu phản hồi hay link quản trị.
   status: NOT_OPEN (chưa mở) | OPEN (đang mở) | CLOSED (đã đóng).
   dataMode: TEST (dữ liệu thử) | LIVE (dữ liệu thật). Giá trị này được điền sẵn vào ô kỹ thuật MODE của Form.
   Chỉ đổi status sau khi đạt cổng launch (NOT_OPEN → OPEN). PRODUCTION luôn đi với dataMode LIVE; trang từ chối cấu hình sai. Các trường text.* để trống thì không hiển thị. */
window.TH2_CONFIG = Object.freeze({
  "version": "1.0.0",
  "mode": "PRODUCTION",
  "dataMode": "LIVE",
  "status": "NOT_OPEN",
  "studyKey": "TH2-PROD-20261201-v100",
  "text": {
    "organization": "",
    "contact": ""
  },
  "forms": {
    "HUMAN": {
      "url": "https://docs.google.com/forms/d/e/1FAIpQLSf4mHYokGAyPpYl1qkbYMApwCchA3_wx_RfnJmi7FsLkgLvyw/viewform",
      "fields": {
        "runId": "entry.1683258136",
        "rsAssign": "entry.338078649",
        "mode": "entry.2075775521",
        "formVersion": "entry.1851437490"
      }
    },
    "AI": {
      "url": "https://docs.google.com/forms/d/e/1FAIpQLSfZgczHBVZ8D1mmGk4V1thg6GwUOsia0kdOmgWqveugMQC6ww/viewform",
      "fields": {
        "runId": "entry.1683258136",
        "rsAssign": "entry.338078649",
        "mode": "entry.2075775521",
        "formVersion": "entry.1851437490"
      }
    }
  }
});
