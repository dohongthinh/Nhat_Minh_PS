function getBMIStatus(bmi) {
  if (bmi < 18.5) {
    return { text: "Thiếu cân", className: "underweight" };
  }
  if (bmi < 23) {
    return { text: "Bình thường", className: "normal" };
  }
  if (bmi < 25) {
    return { text: "Thừa cân", className: "overweight" };
  }
  return { text: "Béo phì", className: "obese" };
}

function calculateBMI() {
  const weightInput = document.getElementById("weight");
  const heightInput = document.getElementById("height");
  const resultBox = document.getElementById("result");

  const weight = parseFloat(weightInput.value);
  const heightCm = parseFloat(heightInput.value);

  if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
    resultBox.innerHTML = " Vui lòng nhập dữ liệu hợp lệ (lớn hơn 0).";
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);
  const bmiRounded = bmi.toFixed(2);

  const status = getBMIStatus(bmi);

  let advice = "";
  if (status.text === "Thiếu cân") {
    advice = "Bạn nên tăng cường dinh dưỡng và tập luyện để tăng cơ.";
  } else if (status.text === "Bình thường") {
    advice = "Tuyệt vời! Hãy duy trì chế độ ăn uống và vận động hiện tại.";
  } else if (status.text === "Thừa cân") {
    advice = "Bạn nên điều chỉnh lượng calo và tăng hoạt động thể chất.";
  } else {
    advice = "Bạn nên có kế hoạch giảm cân rõ ràng và cân nhắc tư vấn chuyên gia.";
  }

  resultBox.innerHTML = `
    BMI của bạn: <strong>${bmiRounded}</strong>
    <span class="status ${status.className}">${status.text}</span>
    <br>
    ${advice}
  `;
}

// Gắn sự kiện cho nút
document.getElementById("calcBtn").addEventListener("click", calculateBMI);

// Bonus: bấm Enter ở ô input cũng tính
document.getElementById("weight").addEventListener("keydown", function (e) {
  if (e.key === "Enter") calculateBMI();
});
document.getElementById("height").addEventListener("keydown", function (e) {
  if (e.key === "Enter") calculateBMI();
});
