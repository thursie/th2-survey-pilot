/* Cấu hình công khai của trang gateway. Không chứa bí mật, dữ liệu phản hồi hay link quản trị.
   status: NOT_OPEN (chưa mở) | OPEN (đang mở) | CLOSED (đã đóng).
   dataMode: TEST (dữ liệu thử) | LIVE (dữ liệu thật). Giá trị này được điền sẵn vào ô kỹ thuật MODE của Form.
   Chỉ đổi status/dataMode sau khi đạt cổng launch. Các trường text.* để trống thì không hiển thị. */
window.TH2_CONFIG = Object.freeze({
  "version": "0.4.0-DEV",
  "mode": "PILOT",
  "dataMode": "TEST",
  "status": "NOT_OPEN",
  "studyKey": "TH2-PILOT-TEST-20261201-v040",
  "text": {
    "organization": "",
    "contact": ""
  },
  "forms": {
    "HUMAN": {
      "url": "https://docs.google.com/forms/d/e/1FAIpQLSeuh1VhmIUgYoxnoYixn4wj0T9FCg5e08Gm4oOA19vAwGsQeA/viewform",
      "fields": {
        "runId": "entry.1683258136",
        "rsAssign": "entry.338078649",
        "mode": "entry.2075775521",
        "formVersion": "entry.1851437490"
      }
    },
    "AI": {
      "url": "https://docs.google.com/forms/d/e/1FAIpQLScltOgmuiCe59ewuSE0oeNvEFnpCDz7JFbv2fWP9yTZT2Jlsg/viewform",
      "fields": {
        "runId": "entry.1683258136",
        "rsAssign": "entry.338078649",
        "mode": "entry.2075775521",
        "formVersion": "entry.1851437490"
      }
    }
  }
});
