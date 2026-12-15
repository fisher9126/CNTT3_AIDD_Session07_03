export const MIN_MINUTES = 15;
export const DEFAULT_MAX_MINUTES = 120;
export const MAI_ROOM_MAX_MINUTES = 240;

const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

export function checkDuration(startTime, endTime, roomName = '') {
  const length = toMinutes(endTime) - toMinutes(startTime);
  if (length < MIN_MINUTES) return 'Mỗi lịch cần dài ít nhất 15 phút';
  const isMaiRoom = roomName === 'Phòng Mai';
  const maxMinutes = isMaiRoom ? MAI_ROOM_MAX_MINUTES : DEFAULT_MAX_MINUTES;
  const maxHours = maxMinutes / 60;
  if (length > maxMinutes) {
    return isMaiRoom
      ? `Phòng Mai cho đặt tối đa ${maxHours} giờ`
      : `Phòng này chỉ cho đặt tối đa ${maxHours} giờ`;
  }
  return null;
}
