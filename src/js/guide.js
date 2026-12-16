/**
 * 各種計画の解説データ配列
 * key: option の value と一致させる（サブメニューがある場合はそちらを優先表示）
 */
const PLAN_DESCRIPTIONS = [
  // --- 基本地形・開拓系 ---
  {
    id: "flatten",
    name: "整地",
    cost: "20G",
    condition: "荒地、建設済みの建物に対して",
    effect: "【地形】平地にする。建物がある場合は取り壊す。",
    note: "施設を建設する場合は整地をしなくても上書きが可能。"
  },
  {
    id: "landfill",
    name: "埋め立て",
    cost: "600G",
    condition: "海に対して",
    effect: "【地形】埋め立てて荒地にする。",
    note: "新しく施設・住宅を作りたい時に活用。"
  },
  {
    id: "dig",
    name: "掘削",
    cost: "300G",
    condition: "すべての地形に対して（任意で発掘率を指定可能）",
    effect: "【地形】陸地を海にする。海に実行した場合、2%×(発掘率)の確率で海底油田が発掘される。",
    note: "発掘率を0にした場合は1と判断される。陸地を減らしたい時にも有効。"
  },
  {
    id: "cutForest",
    name: "伐採",
    cost: "無料（0G）",
    condition: "森に対して",
    effect: "森を平地にして資金を得る。",
    note: "施設・住宅用地を作りたい時や、一時的に資金を得たい時に便利。"
  },
  {
    id: "plantForest",
    name: "植林",
    cost: "200G",
    condition: "平地にのみ",
    effect: "平地を森にする。",
    note: "自然豊かにしたい時や、農場の台風被害軽減を狙う際に。"
  },

  // --- 経済・生産系 ---
  {
    id: "buildFarm",
    name: "農場建設",
    cost: "100G",
    condition: "平地のみ建設可能",
    effect: "【経済】毎ターン食料100を産出。",
    note: "設備強化が可能。台風の被害を受ける。"
  },
  {
    id: "buildFactory",
    name: "工場建設",
    cost: "100G",
    condition: "平地のみ建設可能",
    effect: "【経済】毎ターン「人口 ÷ 4」の資金を産出。",
    note: "設備強化が可能。"
  },
  {
    id: "buildMiningSite",
    name: "採掘場整備",
    cost: "100,000G",
    condition: "対象地形・条件はゲーム側仕様を確認",
    effect: "【経済】資源・資金関連の採掘拠点を整備（Ver.5.1.0追加要素）。",
    note: "詳細はゲーム内挙動またはドキュメント追記に合わせて調整してください。"
  },
  {
    id: "enhanceFacility",
    name: "設備強化",
    cost: "10,000G",
    condition: "未強化の農場・工場（および対象施設・砲台など）",
    effect: "工場：資金産出1.5倍／農場：食料産出+200／油田：資金産出2倍・枯渇率1.75倍。",
    note: "強化済み農場は台風の被害を半減できる。"
  },
  {
    id: "exportFood",
    name: "食料輸出",
    cost: "食料20〜（指定数）",
    condition: "食料がある場合",
    effect: "1食料＝10Gのレートで売却して資金を得る。",
    note: "食料の輸入はできない。"
  },

  // --- 砲撃・防衛・軍事施設系 ---
  {
    id: "buildGun",
    name: "砲台建設",
    cost: "1,200G",
    condition: "平地のみ建設可能",
    effect: "【軍備】砲撃可能数 +1。",
    note: "維持費：600G。計画で自爆可能。設備強化にも対応。"
  },
  {
    id: "buildDefenseFacility",
    name: "防衛施設建設",
    cost: "5,000G",
    condition: "平地のみ建設可能",
    effect: "【軍備】5×5範囲に着弾する通常砲撃を無効化（隕石も防衛可能）。",
    note: "維持費：2,000G。PP弾や怪獣には無効で、範囲内に落ちると破壊され荒地になる。自爆可能。"
  },
  {
    id: "bombard",
    name: "砲撃",
    cost: "120G",
    condition: "どこでも指定可能（砲撃可能数の範囲内）",
    effect: "【攻撃】3×3の範囲にランダム着弾し、命中マスを荒地化。",
    note: "他島への砲撃も可能。"
  },
  {
    id: "spreadBombard",
    name: "拡散弾砲撃",
    cost: "500G",
    condition: "どこでも指定可能（砲撃可能数の範囲内）",
    effect: "【攻撃】5×5の範囲にランダム着弾し、命中マスを荒地化。",
    note: "他島への砲撃も可能。"
  },
  {
    id: "ppBombard",
    name: "PP弾砲撃",
    cost: "10,000,000G",
    condition: "どこでも指定可能（砲撃可能数の範囲内）",
    effect: "【攻撃】指定マスに必ず着弾し、命中マスを荒地化。",
    note: "他島へ砲撃可能。複数回当てることで周囲の防衛施設を破壊できる。"
  },
  {
    id: "randomBombard",
    name: "ランダム弾砲撃",
    cost: "500,000G（表記ゆれ注意：ドキュメント一部記載あり）",
    condition: "どこでも指定可能（砲撃可能数の範囲内）",
    effect: "【攻撃】選択場所を問わず島のどこかに命中し、命中マスを荒地化。",
    note: "他島へ砲撃可能。防衛施設を貫通する。"
  },
  {
    id: "concentratedFire",
    name: "集中砲撃",
    cost: "仕様準拠",
    condition: "自島・対象条件はゲーム側仕様を確認",
    effect: "【攻撃】集中砲撃を実行。",
    note: "必要に応じて詳細な威力・条件を追記してください。"
  },
  {
    id: "selfDestructMilitaryFacility",
    name: "軍事施設自爆",
    cost: "無料（0G）",
    condition: "防衛施設、砲台に対して使用可能",
    effect: "【攻撃/地形】使用マスを海にし、周囲3×3を荒地化。",
    note: "緊急時の防衛・地形変化手段として利用可能。"
  },

  // --- 港・軍艦・移動・高速/一括計画 ---
  {
    id: "buildPort",
    name: "港建設",
    cost: "3,000G",
    condition: "陸地と隣接する海",
    effect: "【軍備】軍艦運用・海関連行動の拠点となる港を建設。",
    note: "維持費：2,500G。撤去するには埋め立て→掘削が必要。"
  },
  {
    id: "buildWarship",
    name: "軍艦建造",
    cost: "最低28,000,000G〜最高445,000,000G",
    condition: "港に隣接する海",
    effect: "【軍備】指定パラメータで軍艦を建造。",
    note: "維持費：20,000G。艦名は15文字以内。SP艦は建造不可。"
  },
  {
    id: "warshipTool",
    name: "軍艦ツール",
    cost: "サブ項目により異なる",
    condition: "対象軍艦・海域条件はサブ項目に準拠",
    effect: "補給・修理・増強・除籍・派遣・船渠移動などの軍艦管理を行う。",
    note: "右側の「軍艦ツールを選択」から具体的な操作を選ぶと詳細が表示されます。"
  },
  {
    id: "fastPlanTool",
    name: "高速計画実行",
    cost: "サブ項目により異なる",
    condition: "各高速計画の条件に準拠",
    effect: "建設や整地・埋め立て・植林などを高速/まとめて実行。",
    note: "右側の「高速計画を選択」から具体的な計画を選ぶと詳細が表示されます。"
  },
  {
    id: "bulkPlanTool",
    name: "一括計画ツール",
    cost: "仕様準拠",
    condition: "各一括計画の条件に準拠",
    effect: "対象マスに対して一括で計画を入力・実行。",
    note: "右側の「一括計画を選択」から具体的な計画を選ぶと詳細が表示されます。"
  },
  {
    id: "goToOtherIsland",
    name: "他の島に行く",
    cost: "仕様準拠",
    condition: "移動先・条件はゲーム側仕様を確認",
    effect: "他島の海域へ移動・行動対象を切り替え。",
    note: "自島に戻る場合は「自島に戻る」を使用。"
  },
  {
    id: "returnToMyIsland",
    name: "自島に戻る",
    cost: "仕様準拠",
    condition: "他島側・遠征中などの状態に準拠",
    effect: "自島の画面・海域へ復帰。",
    note: "必要に応じて備考を追記してください。"
  },
  {
    id: "delayAction",
    name: "遅延行動",
    cost: "仕様準拠",
    condition: "計画キュー・行動順の仕様に準拠",
    effect: "行動のタイミングを調整・遅延させる。",
    note: "必要に応じて備考を追記してください。"
  },

  // --- 石碑・誘致・初期化 ---
  {
    id: "buildMonument",
    name: "石碑建設",
    cost: "500,000,000G",
    condition: "平地にのみ建設可能",
    effect: "島に石碑を建設。",
    note: "国威発揚用。強化することでレベルアップが可能。"
  },
  {
    id: "upgradeMonument",
    name: "石碑強化",
    cost: "500,000,000G",
    condition: "石碑が立っている場所",
    effect: "石碑レベルを上昇させる。",
    note: "50ターンごとに「石碑レベル × 5」の軍艦経験値を獲得。"
  },
  {
    id: "sellMonument",
    name: "石碑売却",
    cost: "無料（0G）",
    condition: "石碑が立っている場所",
    effect: "石碑を「レベル × 5億G」で売却して資金化。",
    note: "破壊される前に資金回収したい場合に有効。"
  },
  {
    id: "sellMonumentPartial",
    name: "石碑部分売却",
    cost: "10Lv単位",
    condition: "石碑レベルが一定以上ある場合",
    effect: "石碑レベルを10Lv単位で一部売却。",
    note: "必要に応じて詳細な返金額・条件を追記してください。"
  },
  {
    id: "inviteResidents",
    name: "誘致活動",
    cost: "10,000,000G",
    condition: "観光者コード入力など条件に準拠",
    effect: "外部からの誘致・観光関連の処理を実行。",
    note: "必要に応じて備考を追記してください。"
  },
  {
    id: "initializeIsland",
    name: "島の初期化",
    cost: "0G",
    condition: "確認の上で実行",
    effect: "島のデータを初期状態へリセット。",
    note: "やり直し用。実行前にセーブデータのバックアップを推奨。"
  },

  // --- 軍艦ツール サブ項目 ---
  {
    id: "refuelWarship",
    name: "燃料補給",
    cost: "500食料〜",
    condition: "軍艦のある海（所有者不問／派遣中・沈没艦は不可）",
    effect: "【軍備】軍艦の燃料を補給し、航行可能にする（1ターンで1燃料消費）。",
    note: "上限を超える分は切り捨て。自島では攻撃を行わない。"
  },
  {
    id: "resupplyWarshipAmmo",
    name: "弾薬補給",
    cost: "20,000G〜",
    condition: "軍艦のある海（所有者不問／派遣中・沈没艦は不可）",
    effect: "【軍備】軍艦の弾薬を補給し、射撃可能にする（1発につき1弾薬消費）。",
    note: "上限を超える分は切り捨て。"
  },
  {
    id: "repairWarship",
    name: "軍艦修理",
    cost: "耐久度1あたり 500,000G",
    condition: "軍艦のある海（所有者不問／派遣中・沈没艦は不可）",
    effect: "【軍備】軍艦の耐久度を回復。",
    note: "沈没した軍艦は修理できない。"
  },
  {
    id: "enhanceWarship",
    name: "軍艦増強",
    cost: "対象軍艦の 200 EXP",
    condition: "軍艦のある海（所有者不問／派遣中・沈没艦は不可）",
    effect: "【軍備】燃料上限・弾薬庫上限・対空砲・耐久上限・主砲などの強化を抽選付与。",
    note: "条件達成で色軍艦へ進化可能。設定からEXP限界までの連続実行も可能。"
  },
  {
    id: "decommissionWarship",
    name: "軍艦除籍",
    cost: "0G",
    condition: "軍艦のある海（所有者のみ）",
    effect: "【軍備】1,000,000Gを獲得し、軍艦を削除。",
    note: "沈没艦や派遣中艦にも使用可能（派遣中に使うと帰還不可）。"
  },
  {
    id: "setWarshipNickname",
    name: "二つ名指定",
    cost: "100,000G",
    condition: "対象軍艦を選択（10文字以内）",
    effect: "軍艦に二つ名を設定。",
    note: "必要に応じて備考を追記してください。"
  },
  {
    id: "showWarshipDetails",
    name: "詳細情報提示",
    cost: "無料",
    condition: "対象軍艦を選択",
    effect: "軍艦の各種パラメータや状態を表示。",
    note: "必要に応じて備考を追記してください。"
  },
  {
    id: "convertAchievementToExp",
    name: "実績pt変換",
    cost: "実績Pt指定",
    condition: "実績Ptを保有している場合",
    effect: "実績Ptを経験値へ変換。",
    note: "必要に応じて備考を追記してください。"
  },
  {
    id: "remodelWarshipWeapon",
    name: "武器換装",
    cost: "仕様準拠",
    condition: "主砲+1／魚雷+1などの換装条件に準拠",
    effect: "軍艦の武装を換装。",
    note: "必要に応じて備考を追記してください。"
  },
  {
    id: "discardWarshipWreckage",
    name: "残骸破棄",
    cost: "仕様準拠",
    condition: "残骸が存在する場合",
    effect: "軍艦の残骸を破棄。",
    note: "必要に応じて備考を追記してください。"
  },
  {
    id: "dispatchWarship",
    name: "軍艦派遣",
    cost: "仕様準拠",
    condition: "派遣可能な状態・海域条件に準拠",
    effect: "軍艦を他海域・他島方面へ派遣。",
    note: "燃料・弾薬残量に注意。"
  },
  {
    id: "requestWarshipReturn",
    name: "軍艦帰還要請",
    cost: "仕様準拠",
    condition: "派遣中の軍艦が存在する場合",
    effect: "派遣中の軍艦に帰還を要請。",
    note: "必要に応じて備考を追記してください。"
  },
  {
    id: "emergencyReturn",
    name: "緊急帰還",
    cost: "80,000,000G",
    condition: "対象軍艦が存在する場合",
    effect: "軍艦を緊急帰還させる。",
    note: "必要に応じて備考を追記してください。"
  },
  {
    id: "moveWarshipToDock",
    name: "船渠へ移動",
    cost: "仕様準拠",
    condition: "船渠に空きがある場合（最大5隻まで安全保管）",
    effect: "軍艦を船渠へ格納・移動。",
    note: "必要に応じて備考を追記してください。"
  },
  {
    id: "returnWarshipFromDock",
    name: "海域へ復帰",
    cost: "仕様準拠",
    condition: "船渠に軍艦がいる場合",
    effect: "船渠から海域へ軍艦を復帰。",
    note: "必要に応じて備考を追記してください。"
  },

  // --- 高速計画・一括計画 サブ項目 ---
  {
    id: "fastBuildFarm",
    name: "高速農場建設",
    cost: "10,000G",
    condition: "対象条件に準拠",
    effect: "農場を高速建設。",
    note: "Ver.5.1.0追加の高速計画。"
  },
  {
    id: "fastBuildFactory",
    name: "高速工場建設",
    cost: "10,000G",
    condition: "対象条件に準拠",
    effect: "工場を高速建設。",
    note: "Ver.5.1.0追加の高速計画。"
  },
  {
    id: "fastBuildGun",
    name: "高速砲台建設",
    cost: "120,000G",
    condition: "対象条件に準拠",
    effect: "砲台を高速建設。",
    note: "Ver.5.1.0追加の高速計画。"
  },
  {
    id: "fastBuildDefenseFacility",
    name: "高速防衛施設建設",
    cost: "500,000G",
    condition: "対象条件に準拠",
    effect: "防衛施設を高速建設。",
    note: "Ver.5.1.0追加の高速計画。"
  },
  {
    id: "fastFlattenAll",
    name: "一括地ならし",
    cost: "荒地数 × 200G",
    condition: "荒地が存在する場合",
    effect: "荒地を一括で地ならし。",
    note: "Ver.5.1.0追加の高速計画。"
  },
  {
    id: "fastFlatten",
    name: "地ならし",
    cost: "200G",
    condition: "対象条件に準拠",
    effect: "対象箇所を高速で地ならし。",
    note: "Ver.5.1.0追加の高速計画。"
  },
  {
    id: "fastLandfill",
    name: "高速埋め立て",
    cost: "60,000G",
    condition: "海・対象条件に準拠",
    effect: "海を高速で埋め立て。",
    note: "Ver.5.1.0追加の高速計画。"
  },
  {
    id: "fastPlantForest",
    name: "高速植林",
    cost: "20,000G",
    condition: "平地・対象条件に準拠",
    effect: "平地を高速で植林。",
    note: "Ver.5.1.0追加の高速計画。"
  },
  {
    id: "bulkFlattenWaste",
    name: "整地一括入力",
    cost: "仕様準拠",
    condition: "荒地が存在する場合",
    effect: "荒地に対する整地計画を一括入力。",
    note: "必要に応じて詳細を追記してください。"
  }
];

// 配列をIDで高速検索できるようにMap化
const PLAN_DESCRIPTION_MAP = new Map(
  PLAN_DESCRIPTIONS.map((item) => [item.id, item])
);

/**
 * 現在選択されている計画IDを取得する
 * サブセレクトが開いていて値が選ばれていればそちらを優先
 */
function getSelectedPlanId() {
  const actionSelect = document.getElementById("actionSelect");
  const warshipSub = document.getElementById("warshipSubSelect");
  const fastPlanSub = document.getElementById("fastPlanSubSelect");
  const bulkPlanSub = document.getElementById("bulkPlanSubSelect");

  if (!actionSelect) return "";

  const mainValue = actionSelect.value;
  if (mainValue === "warshipTool" && warshipSub && warshipSub.value) {
    return warshipSub.value;
  }
  if (mainValue === "fastPlanTool" && fastPlanSub && fastPlanSub.value) {
    return fastPlanSub.value;
  }
  if (mainValue === "bulkPlanTool" && bulkPlanSub && bulkPlanSub.value) {
    return bulkPlanSub.value;
  }
  return mainValue;
}

/**
 * 選択中の計画に合わせて解説欄を更新する
 */
function updatePlanGuide() {
  const titleEl = document.getElementById("planGuideTitle");
  const costEl = document.getElementById("planGuideCost");
  const summaryEl = document.getElementById("planGuideSummary");
  const detailsEl = document.getElementById("planGuideDetails");
  const conditionEl = document.getElementById("planGuideCondition");
  const effectEl = document.getElementById("planGuideEffect");
  const noteEl = document.getElementById("planGuideNote");

  if (!titleEl || !summaryEl || !detailsEl) return;

  const selectedId = getSelectedPlanId();
  if (!selectedId) {
    titleEl.textContent = "計画解説";
    if (costEl) costEl.textContent = "";
    summaryEl.textContent = "計画を選択すると、ここに費用・使用条件・効果などの解説が表示されます。";
    detailsEl.style.display = "none";
    return;
  }

  const plan = PLAN_DESCRIPTION_MAP.get(selectedId);
  if (!plan) {
    titleEl.textContent = selectedId;
    if (costEl) costEl.textContent = "";
    summaryEl.textContent = "この計画の解説データは未登録です。";
    detailsEl.style.display = "none";
    return;
  }

  titleEl.textContent = plan.name;
  if (costEl) costEl.textContent = plan.cost ? `費用: ${plan.cost}` : "";
  summaryEl.textContent = plan.effect || "";

  conditionEl.textContent = plan.condition || "—";
  effectEl.textContent = plan.effect || "—";
  noteEl.textContent = plan.note || "—";
  detailsEl.style.display = "";
}

document.addEventListener("DOMContentLoaded", () => {
  const selectIds = [
    "actionSelect",
    "warshipSubSelect",
    "fastPlanSubSelect",
    "bulkPlanSubSelect"
  ];

  selectIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("change", updatePlanGuide);
    }
  });

  updatePlanGuide();
});
