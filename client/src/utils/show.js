// 从 Element Plus 中导入 ElMessage
import { ElMessage } from 'element-plus';

/**
 * 显示消息提示
 * @param {string} type - 消息类型，可选值：success, warning, info, error
 * @param {string} message - 消息内容
 */
export function showMessage(type, message) {
  // 验证消息类型
  const validTypes = ['success', 'warning', 'info', 'error'];
  if (!validTypes.includes(type)) {
    type = 'info'; // 默认使用 info 类型
  }
  
  // 调用 Element Plus 的消息组件
  ElMessage({
    type,
    message,
    showClose: true, // 显示关闭按钮
    duration: 3000 // 3秒后自动关闭
  });
}