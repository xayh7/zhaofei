(() => {
  "use strict";

  const pages = [...document.querySelectorAll(".page")];
  const loveModal = document.getElementById("love-modal");
  const scoreOverlay = document.getElementById("score-overlay");
  const scoreNumber = document.getElementById("score-number");
  const physicalResultOverlay = document.getElementById("physical-result-overlay");
  const physicalResultCard = document.getElementById("physical-result-card");
  const physicalResultIcon = document.getElementById("physical-result-icon");
  const physicalResultText = document.getElementById("physical-result-text");
  const physicalResultNote = document.getElementById("physical-result-note");
  const exam2023Button = document.getElementById("draw-score-2023");
  const loveChoiceNote = document.getElementById("love-choice-note");
  let confessedLove = false;
  let score2023 = null;
  let locked = false;

  function showPage(id) {
    pages.forEach((page) => page.classList.toggle("active", page.id === id));
    window.scrollTo(0, 0);
  }

  function randomInteger(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function randomIntegerExcept(min, max, excluded) {
    const value = randomInteger(min, max - 1);
    return value >= excluded ? value + 1 : value;
  }

  function weightedScore(line, passChance) {
    return Math.random() < passChance
      ? randomInteger(line, 750)
      : randomInteger(0, line - 1);
  }

  function revealScore(score, destination) {
    if (locked) return;
    locked = true;
    scoreNumber.textContent = String(score);
    scoreOverlay.hidden = false;
    window.setTimeout(() => {
      scoreOverlay.hidden = true;
      showPage(destination);
      locked = false;
    }, 1450);
  }

  function revealPhysicalResult(passed, nextStep) {
    if (locked) return;
    locked = true;
    physicalResultCard.classList.toggle("failed", !passed);
    physicalResultIcon.textContent = passed ? "✓" : "×";
    physicalResultText.textContent = passed ? "体检通过" : "体检未通过";
    physicalResultNote.textContent = passed
      ? "各项检查符合招飞要求"
      : "本次检查未达到招飞要求";
    physicalResultOverlay.hidden = false;
    window.setTimeout(() => {
      physicalResultOverlay.hidden = true;
      locked = false;
      nextStep();
    }, 1450);
  }

  function fail(message) {
    document.getElementById("failure-message").textContent = message;
    showPage("failure");
  }

  document.getElementById("start-physical-2023").addEventListener("click", () => {
    const passed = Math.random() < 0.5;
    revealPhysicalResult(passed, () => {
      if (passed) {
        showPage("exam-2023");
        window.setTimeout(() => { loveModal.hidden = false; }, 420);
      } else {
        fail("很遗憾，你没有通过 2023 中航招飞体检。一次结果并不能定义你，调整好状态，人生还有很多条跑道。");
      }
    });
  });

  document.querySelectorAll("[data-love]").forEach((button) => {
    button.addEventListener("click", () => {
      confessedLove = button.dataset.love === "yes";
      loveModal.hidden = true;
      exam2023Button.disabled = false;
      loveChoiceNote.textContent = confessedLove
        ? "你选择了勇敢示爱。成绩一定低于 457 分，特殊分数也许会出现。"
        : "你选择了专心考试。成绩将由命运决定。";
      exam2023Button.focus();
    });
  });

  exam2023Button.addEventListener("click", () => {
    score2023 = confessedLove
      ? (Math.random() < 0.5 ? 436 : randomIntegerExcept(0, 456, 436))
      : weightedScore(457, 0.1);

    if (score2023 >= 457) {
      document.getElementById("success-message").textContent = `恭喜你以 ${score2023} 分跨过 457 分录取线！发动机已经轰鸣，愿你一路向云端，飞向属于自己的蓝天。`;
      revealScore(score2023, "success");
    } else {
      revealScore(score2023, "physical-2024");
    }
  });

  document.getElementById("start-physical-2024").addEventListener("click", () => {
    const passed = Math.random() < 0.05;
    revealPhysicalResult(passed, () => {
      showPage(passed ? "exam-2024" : "exam-fifth");
    });
  });

  document.getElementById("draw-score-2024").addEventListener("click", () => {
    const score = weightedScore(520, 0.5);
    if (score >= 520) {
      document.getElementById("success-message").textContent = `恭喜你以 ${score} 分跨过 520 分录取线！这一年的坚持终于有了回响，跑道已经清空，准备起飞！`;
      revealScore(score, "success");
    } else {
      scoreNumber.textContent = String(score);
      scoreOverlay.hidden = false;
      window.setTimeout(() => {
        scoreOverlay.hidden = true;
        fail(`你的成绩是 ${score} 分，没能达到 520 分录取线。很遗憾，本次招飞之旅结束，但你依然可以奔赴属于自己的广阔天地。`);
      }, 1450);
    }
  });

  document.getElementById("draw-score-fifth").addEventListener("click", () => {
    const score = Math.random() < 0.5 ? 520 : randomIntegerExcept(0, 750, 520);

    if (score === 520 && score2023 === 436) {
      revealScore(score, "easter-egg");
    } else if (score > 520) {
      document.getElementById("no-flight-message").textContent = `你考出了 ${score} 分，已经超过 520 分。如此耀眼的实力，何必只等一条跑道？天空、星辰和更广阔的未来都任你选择！`;
      revealScore(score, "no-flight-needed");
    } else {
      document.getElementById("zzy-rant-message").textContent = score === 520
        ? "成绩虽然正好是 520 分，但没有集齐 436 与 520 的神秘组合。ZZY 看着那只巨大的乌龟，沉默了很久：这结果……真的很难评。"
        : `成绩只有 ${score} 分，没能摸到 520。ZZY 看着那只巨大的乌龟，沉默了很久：这结果……你自己看看，真的很难评。`;
      revealScore(score, "zzy-rant");
    }
  });

  document.querySelectorAll(".restart-button").forEach((button) => {
    button.addEventListener("click", () => {
      confessedLove = false;
      score2023 = null;
      locked = false;
      exam2023Button.disabled = true;
      loveChoiceNote.textContent = "关于 ZZY 的选择尚未做出。";
      showPage("physical-2023");
    });
  });
})();
