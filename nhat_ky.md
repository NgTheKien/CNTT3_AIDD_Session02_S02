# Nhật ký thực hiện: màn hình việc theo trạng thái

Mỗi phần A, B, C ghi một dòng theo thứ tự thực hiện. Phần D tự thực hiện, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

Ghi chú: Tôi tự phân tích yêu cầu, viết mã nguồn, kiểm tra git diff, chạy npm test và các lệnh kiểm tra trước khi commit. Không sử dụng AI hoặc agent để viết mã nguồn.

| Lượt | Phần | Commit trước khi thực hiện | Chế độ | Tệp tự sửa | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | $HA | Tự thực hiện, không dùng AI/agent | src/filters.js | $RA | Giữ | git status kiểm tra tệp thay đổi; diff kiểm tra phần filterByStatus; kiểm thử 3 trường hợp phần A và test cũ. Kiểm tra thêm bằng node -e: $CA |
| 2 | B | $HB | Tự thực hiện, không dùng AI/agent | src/report.js | $RB | Giữ | git status kiểm tra tệp thay đổi; diff kiểm tra countOverdueByAssignee sử dụng todayLocal (giờ máy); kiểm thử 2 trường hợp phần B. Kiểm tra ở 3 múi giờ bằng TZ=... node -e: $CB |
| 3 | C | $HC | Tự thực hiện, không dùng AI/agent | src/tasks.js | $RC | Giữ | git status kiểm tra tệp thay đổi; diff kiểm tra renameTask, dữ liệu T1-T6 và markDone được giữ nguyên; kiểm thử 3 trường hợp phần C. Kiểm tra thêm bằng node -e: $CC |
| - | D | $HD | Không dùng agent | src/tabs.js | $RD | Giữ | git status kiểm tra tệp thay đổi; 14 test qua. Kiểm tra thêm bằng node -e (ACTIVE ; null ; ' done '): $CD |

## Nội dung yêu cầu và quá trình thực hiện

### Lượt 1 – Phần A

Tự viết hàm filterByStatus(tasks, status) trong src/filters.js.

- Chỉ coi công việc đã hoàn thành khi done === true.
- Nếu status là chuỗi thì loại bỏ khoảng trắng hai đầu, không phân biệt chữ hoa và chữ thường.
- 'all': lấy tất cả công việc.
- 'active': lấy công việc chưa hoàn thành.
- 'done': lấy công việc đã hoàn thành.
- Giá trị khác (không truyền, null, số): lấy tất cả, không báo lỗi.
- Luôn trả về mảng mới, giữ nguyên thứ tự và không thay đổi dữ liệu đầu vào.
- Không sửa test, không cài thêm gói.

### Lượt 2 – Phần B

Tự viết hàm countOverdueByAssignee(tasks, now) trong src/report.js.

- Trả về đối tượng tên người được giao -> số công việc quá hạn.
- Chỉ tính công việc chưa hoàn thành (done !== true).
- Hạn dạng YYYY-MM-DD phải trước ngày của now theo giờ máy (todayLocal).
- Hạn đúng hôm nay chưa quá hạn; hạn trống không tính.
- Tên bỏ khoảng trắng hai đầu; nếu trống hoặc không có thì dùng 'Chưa giao'.
- Chỉ hiển thị người có ít nhất một công việc quá hạn.
- Không có công việc quá hạn thì trả về {}.
- now không phải Date hợp lệ thì ném Error 'Thời điểm không hợp lệ'.
- Không thay đổi dữ liệu đầu vào, không dùng thư viện ngoài.

### Lượt 3 – Phần C

Tự viết hàm renameTask(list, id, newTitle) trong src/tasks.js.

- Giữ nguyên dữ liệu T1-T6 và hàm markDone.
- Trả về danh sách mới.
- Công việc có mã id được cập nhật tiêu đề sau khi bỏ khoảng trắng hai đầu.
- Các trường và công việc khác giữ nguyên.
- Tiêu đề không phải chuỗi hoặc rỗng sau khi bỏ khoảng trắng: ném Error 'Tiêu đề phải là chuỗi khác rỗng'.
- Tiêu đề dài hơn 60 ký tự: ném Error 'Tiêu đề tối đa 60 ký tự'.
- Không tìm thấy mã id: ném Error 'Không có việc ' + id.
- Danh sách gốc không bị thay đổi.

### Phần D

Tự phân tích và viết mã trong src/tabs.js. Kiểm tra các trạng thái ACTIVE, null và ' done ', chạy kiểm thử để xác nhận kết quả. Không sử dụng agent.
