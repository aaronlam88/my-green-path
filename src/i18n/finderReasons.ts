import type { LocaleId } from "./config";

/** One reason per finder option, aligned with QUESTIONS / localized option order. */
export const FINDER_REASONS: Record<LocaleId, (string | null)[][]> = {
  en: [
    [
      "Because you are an F-1 student in the U.S.",
      "Because you are already working in the U.S. on a visa",
      "Because you are starting from outside the U.S.",
      "Because your current status is uncertain",
    ],
    [
      "Because your spouse or fiancé(e) is a U.S. citizen",
      "Because your spouse is a green-card holder",
      "Because a close relative is a U.S. citizen",
      null,
    ],
    [
      "Because an employer would sponsor you",
      "Because of your publications, citations, or acclaim",
      "Because of your advanced degree and nationally important work",
      null,
    ],
    [
      "Because you could meet the current EB-5 investment minimum",
      "Because investment may be possible with help",
      null,
    ],
    [
      "Because you fear persecution tied to a protected ground",
      "Because you were harmed by crime, trafficking, or abuse",
      null,
    ],
    ["Because you were likely born in a DV-eligible country", null],
    [
      "Because you were admitted as a refugee or a special statute may fit",
      null,
    ],
  ],
  zh: [
    [
      "因为你是目前在美国的 F-1 学生",
      "因为你已经持签证在美国工作",
      "因为你人在美国境外",
      "因为你目前的身份还不清楚",
    ],
    [
      "因为你的配偶或未婚夫/妻是美国公民",
      "因为你的配偶持有绿卡",
      "因为你有近亲是美国公民",
      null,
    ],
    [
      "因为雇主愿意为你担保",
      "因为你有较强的论文、引用或业内声誉",
      "因为你有高等学位，并且工作对美国有重要意义",
      null,
    ],
    ["因为你能达到当前 EB-5 的最低投资额", "因为有家人或合伙人帮助时，或许可以投资", null],
    [
      "因为你害怕因受保护的理由受到迫害",
      "因为你曾因犯罪、人口贩运或虐待受到伤害",
      null,
    ],
    ["因为你很可能出生在符合多元化签证条件的国家", null],
    ["因为你以难民身份入境，或可能符合某项特别法律", null],
  ],
  vi: [
    [
      "Vì hiện bạn là sinh viên F-1 tại Hoa Kỳ",
      "Vì bạn đang làm việc tại Hoa Kỳ bằng thị thực",
      "Vì bạn đang ở ngoài Hoa Kỳ",
      "Vì tình trạng hiện tại của bạn chưa rõ",
    ],
    [
      "Vì vợ/chồng hoặc vị hôn phu/thê của bạn là công dân Hoa Kỳ",
      "Vì vợ/chồng của bạn có thẻ xanh",
      "Vì bạn có thân nhân gần là công dân Hoa Kỳ",
      null,
    ],
    [
      "Vì nhà tuyển dụng sẵn sàng bảo lãnh bạn",
      "Vì bạn có công bố, trích dẫn hoặc uy tín chuyên môn khá mạnh",
      "Vì bạn có bằng cấp cao và công việc quan trọng đối với Hoa Kỳ",
      null,
    ],
    [
      "Vì bạn đáp ứng được mức đầu tư EB-5 hiện hành",
      "Vì việc đầu tư có thể làm được nếu có người hỗ trợ",
      null,
    ],
    [
      "Vì bạn sợ bị bức hại vì một lý do được luật bảo vệ",
      "Vì bạn từng bị hại bởi tội phạm, buôn người hoặc bạo hành",
      null,
    ],
    ["Vì bạn có lẽ đã sinh ra tại quốc gia đủ điều kiện xin thị thực đa dạng", null],
    ["Vì bạn được nhận với tư cách người tị nạn, hoặc có thể thuộc một luật riêng", null],
  ],
  es: [
    [
      "Porque ahora es estudiante F-1 en EE. UU.",
      "Porque ya trabaja en EE. UU. con una visa",
      "Porque está fuera de EE. UU.",
      "Porque su estatus actual no está claro",
    ],
    [
      "Porque su cónyuge o prometido(a) es ciudadano de EE. UU.",
      "Porque su cónyuge tiene tarjeta verde",
      "Porque un familiar cercano es ciudadano de EE. UU.",
      null,
    ],
    [
      "Porque un empleador estaría dispuesto a patrocinarle",
      "Porque tiene publicaciones, citas o reconocimiento profesional sólidos",
      "Porque tiene un título avanzado y un trabajo de importancia para EE. UU.",
      null,
    ],
    [
      "Porque puede cubrir el mínimo vigente de inversión EB-5",
      "Porque la inversión podría ser posible con ayuda",
      null,
    ],
    [
      "Porque teme persecución ligada a un motivo protegido",
      "Porque sufrió daño por un delito, trata o maltrato",
      null,
    ],
    ["Porque es probable que haya nacido en un país elegible para la visa de diversidad", null],
    [
      "Porque fue admitido como refugiado, o una ley especial podría aplicarle",
      null,
    ],
  ],
  ja: [
    [
      "米国の F-1 の学生だからです",
      "すでにビザで米国で働いているからです",
      "米国の外にいるからです",
      "今の資格がはっきりしないからです",
    ],
    [
      "配偶者または婚約者が米国市民だからです",
      "配偶者がグリーンカードを持っているからです",
      "近い親族が米国市民だからです",
      null,
    ],
    [
      "雇用主が申請してくれる見込みがあるからです",
      "論文、被引用、または専門的な評価が十分あるからです",
      "上級学位があり、米国にとって重要な仕事をしているからです",
      null,
    ],
    ["今の EB-5 の最低額を満たせるからです", "助けがあれば投資できるかもしれないからです", null],
    [
      "守られる理由に関わる迫害を恐れているからです",
      "犯罪、人身取引、または虐待で被害を受けたからです",
      null,
    ],
    ["多様性ビザの対象国で生まれた可能性が高いからです", null],
    ["難民として入国した、または特別法が当てはまりそうだからです", null],
  ],
  ko: [
    [
      "지금 미국 F-1 학생이기 때문입니다",
      "이미 비자로 미국에서 일하고 있기 때문입니다",
      "미국 밖에 있기 때문입니다",
      "현재 신분이 분명하지 않기 때문입니다",
    ],
    [
      "배우자 또는 약혼자가 미국 시민이기 때문입니다",
      "배우자가 영주권을 가지고 있기 때문입니다",
      "가까운 친족이 미국 시민이기 때문입니다",
      null,
    ],
    [
      "고용주가 신청해 줄 가능성이 있기 때문입니다",
      "논문, 피인용, 또는 전문적 평가가 충분하기 때문입니다",
      "고급 학위가 있고 미국에 중요한 일을 하고 있기 때문입니다",
      null,
    ],
    ["현재 EB-5 최저액을 맞출 수 있기 때문입니다", "도움이 있으면 투자가 가능할 수 있기 때문입니다", null],
    [
      "보호되는 사유와 관련된 박해를 두려워하기 때문입니다",
      "범죄, 인신매매, 또는 학대로 피해를 입었기 때문입니다",
      null,
    ],
    ["다양성 비자 대상 나라에서 태어났을 가능성이 높기 때문입니다", null],
    ["난민으로 입국했거나 특별법이 해당될 수 있기 때문입니다", null],
  ],
};
