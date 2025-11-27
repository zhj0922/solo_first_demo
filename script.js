// 获取DOM元素
const timeElement = document.getElementById("time");
const progressFillElement = document.getElementById("progressFill");
const progressPercentageElement = document.getElementById("progressPercentage");
const fishingTextElement = document.getElementById("fishingText");

// 更新函数，每秒执行一次
function update() {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentSecond = now.getSeconds();

  // 计算倒计时
  const targetHour = 18;
  const targetMinute = 0;

  let hoursLeft, minutesLeft;

  // 计算总分钟数差
  const totalTargetMinutes = targetHour * 60 + targetMinute;
  const totalCurrentMinutes = currentHour * 60 + currentMinute;
  const totalMinutesLeft = totalTargetMinutes - totalCurrentMinutes;

  if (totalMinutesLeft > 0) {
    // 还没到18:00
    hoursLeft = Math.floor(totalMinutesLeft / 60);
    minutesLeft = totalMinutesLeft % 60;
  } else {
    // 已经过了18:00
    hoursLeft = 0;
    minutesLeft = 0;
  }

  // 格式化时间显示
  const formattedHours = hoursLeft.toString().padStart(2, "0");
  const formattedMinutes = minutesLeft.toString().padStart(2, "0");
  timeElement.textContent = `${formattedHours}:${formattedMinutes}`;

  // 计算工作进度（9:00-18:00）
  const workStartHour = 9;
  const workEndHour = 18;
  const totalWorkMinutes = (workEndHour - workStartHour) * 60;

  let progressPercentage;

  if (currentHour < workStartHour) {
    // 还没到上班时间
    progressPercentage = 0;
  } else if (currentHour >= workEndHour) {
    // 已经下班
    progressPercentage = 100;
  } else {
    // 工作时间内
    const elapsedWorkMinutes =
      (currentHour - workStartHour) * 60 + currentMinute;
    progressPercentage = Math.min(
      Math.round((elapsedWorkMinutes / totalWorkMinutes) * 100),
      100
    );
  }

  // 更新进度条
  progressFillElement.style.width = `${progressPercentage}%`;
  progressPercentageElement.textContent = `${progressPercentage}%`;

  // 更新摸鱼指数文案
  let fishingText;

  if (currentHour < 9) {
    fishingText = "还没到上班时间，好好享受早晨吧！";
  } else if (currentHour < 12) {
    fishingText = "加油，刚开始工作，效率满满！";
  } else if (currentHour < 14) {
    fishingText = "午休时间，适当放松一下吧！";
  } else if (currentHour < 16) {
    fishingText = "下午工作时间，继续努力！";
  } else if (currentHour < 17 || (currentHour === 17 && currentMinute < 30)) {
    fishingText = "接近下班，坚持住！";
  } else if (currentHour < 18) {
    fishingText = "马上下班，准备收拾东西！";
  } else {
    fishingText = "已经下班啦，好好休息！";
  }

  fishingTextElement.textContent = fishingText;
}

// 初始调用一次update函数
update();

// 每秒调用一次update函数
setInterval(update, 1000);
