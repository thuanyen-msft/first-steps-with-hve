/* M12: an optional set of role guides. Ten cards (nine roles and the Utility reference page) read from the HVE role guides; the facts live in HVE.refs.roles. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var T = HVE.text;
  var VERIFIED = '2026-12-29';

  /* Small builders keep the ten steps short; every step has the same shape. */
  var S = function (n, en, vi, ko, th) { return { n: n, text: T(en, vi, ko, th) }; };
  var H = function (who, en, vi, ko, th) { return { with: who, text: T(en, vi, ko, th) }; };
  function roleName(id) {
    return HVE.refs.roles.list.find(function (role) { return role.id === id; }).name;
  }

  function link(id, label) {
    var name = roleName(id);
    function card(text) { return '[' + text + '](#roles-' + id + ')'; }
    return T(card(label), card(label), card(name.ko), card(name.th));
  }
  var row = function (en, vi, ko, th, id, label) { return [T(en, vi, ko, th), link(id, label)]; };
  var ifYou = function (en, vi, ko, th) { return T('Open this card if you ' + en, 'Mở thẻ này nếu bạn ' + vi, ko, th); };

  var promptLabel = T('Sample prompt (Contoso Workshop Assistant)', 'Prompt mẫu (Contoso Workshop Assistant)', '예시 프롬프트(Contoso Workshop Assistant)', 'ตัวอย่างพรอมต์ (Contoso Workshop Assistant)');
  var promptIntro = T(
    'Try this only if you built Contoso Workshop Assistant in the earlier modules. It asks for a written result and no code change. Read what Copilot wants to write before you allow it.',
    'Chỉ thử prompt này nếu bạn đã xây dựng Contoso Workshop Assistant ở các module trước. Prompt yêu cầu Copilot trả lời bằng văn bản, không sửa code. Hãy đọc kỹ nội dung Copilot định ghi trước khi cho phép.',
    '이전 모듈에서 Contoso Workshop Assistant를 만든 경우에만 시도하세요. 코드를 변경하지 않고 결과를 글로 작성해 달라는 요청입니다. 허용하기 전에 Copilot이 작성하려는 내용을 읽으세요.',
    'ลองใช้เฉพาะเมื่อคุณสร้าง Contoso Workshop Assistant ในโมดูลก่อนหน้าแล้ว พรอมต์นี้ขอผลลัพธ์เป็นลายลักษณ์อักษรโดยไม่แก้โค้ด อ่านสิ่งที่ Copilot จะเขียนก่อนอนุญาต'
  );
  var ownsLabel = T('I can say what this role owns and name one hand-off.', 'Tôi giải thích được vai trò này phụ trách việc gì và nêu được một ví dụ về handoff.', '이 역할이 담당하는 일과 인계 사례 한 가지를 설명할 수 있습니다.', 'ฉันบอกได้ว่าบทบาทนี้รับผิดชอบอะไรและยกตัวอย่างการส่งต่องานได้หนึ่งกรณี');

  function documented(name, source) {
    return {
      status: 'documented',
      note: T(
        'Compared with the roles index and the HVE guide index: the primary stages agree. Commands and modes come from the ' + name + ' page. The responsibilities are this site\'s own summary.',
        'Đã đối chiếu với trang chỉ mục vai trò và mục lục hướng dẫn HVE: các giai đoạn chính khớp nhau. Lệnh và mode lấy từ trang ' + name + '. Trang này tự tổng hợp phần mô tả trách nhiệm.',
        '역할 색인 및 HVE 가이드 색인과 대조한 결과 주요 단계가 일치합니다. 명령과 모드는 ' + name + ' 페이지에서 가져왔습니다. 담당 업무는 이 사이트에서 자체적으로 요약했습니다.',
        'เมื่อเทียบกับดัชนีบทบาทและดัชนีคู่มือ HVE แล้ว ขั้นตอนหลักตรงกัน คำสั่งและโหมดมาจากหน้า ' + name + ' ส่วนหน้าที่รับผิดชอบเป็นบทสรุปที่เว็บไซต์นี้จัดทำเอง'
      ),
      source: source,
      verified: VERIFIED
    };
  }

  function alpha(note, source) { return { status: 'alpha', note: note, source: source, verified: VERIFIED }; }

  function roleTitle(id, label) {
    var name = roleName(id);
    return T('Optional: ' + label + ' role guide', 'Tùy chọn: hướng dẫn vai trò ' + label, '선택 사항: ' + name.ko + ' 역할 가이드', 'ไม่บังคับ: คู่มือบทบาท ' + name.th);
  }

  function guide(role, source, who, summary, stages, skills, canvases, responsibilities, handoffs, practice) {
    var view = { summary: summary, stages: stages, skills: skills };
    if (canvases) view.canvases = canvases;
    return { type: 'roleGuide', role: role, source: source, who: who, view: view, responsibilities: responsibilities, handoffs: handoffs, practice: practice };
  }

  function sample(en, vi, ko, th) {
    return [{ type: 'text', text: promptIntro }, { type: 'prompt', label: promptLabel, text: T(en, vi, ko, th) }];
  }

  function ownsCheck(stepId) {
    return { type: 'check', id: stepId + '-owns', kind: 'verify', label: ownsLabel };
  }

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'roles',
    group: 'hero',
    optional: true,
    title: T('Role guides', 'Hướng dẫn theo vai trò', '역할별 가이드', 'คู่มือตามบทบาท'),
    summary: T(
      'An optional guide to ten HVE role cards: nine roles and the Utility reference page. Each card shows the role\'s primary stages among the nine lifecycle stages, what it owns, and who it hands work to.',
      'Phần hướng dẫn tùy chọn này gồm mười thẻ HVE: chín vai trò và một trang tham khảo Utility. Mỗi thẻ vai trò cho biết trong chín giai đoạn của vòng đời dự án, vai trò đó tham gia chủ yếu ở giai đoạn nào, phụ trách việc gì và bàn giao công việc cho ai.',
      'HVE 카드 10개(역할 9개와 Utility 참조 페이지)를 소개하는 선택 가이드입니다. 각 역할 카드에서 프로젝트 수명 주기 9단계 중 주로 참여하는 단계와 담당 업무, 업무를 넘겨받는 사람을 확인할 수 있습니다.',
      'คู่มือเสริมแนะนำการ์ด HVE สิบใบ ได้แก่ เก้าบทบาทและหน้าอ้างอิง Utility การ์ดแต่ละใบแสดงขั้นตอนหลักของบทบาทนั้นจากเก้าขั้นตอนในวงจรงาน หน้าที่รับผิดชอบ และผู้ที่รับงานต่อ'
    ),
    goal: T(
      'Find your HVE role, see where it works in the lifecycle, and know what it owns and hands off.',
      'Tìm vai trò HVE của bạn, xác định các giai đoạn bạn tham gia trong vòng đời dự án, việc bạn phụ trách và việc bạn bàn giao.',
      '자신에게 맞는 HVE 역할을 찾고, 프로젝트 수명 주기의 어느 단계에 참여하는지, 어떤 업무를 맡고 어떤 일을 인계하는지 알아보세요.',
      'ค้นหาบทบาท HVE ของคุณ ดูว่าทำงานในขั้นตอนใดของวงจรงาน รับผิดชอบอะไร และส่งต่องานอะไรบ้าง'
    ),
    produces: [
      T('Your role and the lifecycle stages where it works.', 'Vai trò của bạn và những giai đoạn bạn tham gia trong vòng đời dự án', '자신의 역할과 그 역할이 참여하는 수명 주기 단계', 'บทบาทของคุณและขั้นตอนในวงจรงานที่คุณมีส่วนร่วม'),
      T('One hand-off between two roles, in your own words.', 'Một ví dụ về handoff giữa hai vai trò do bạn tự diễn đạt', '두 역할 간의 인계 사례 한 가지를 자신의 말로 설명하기', 'อธิบายการส่งต่องานระหว่างสองบทบาทหนึ่งกรณีด้วยคำพูดของคุณเอง')
    ],
    needs: [
      T('Nothing to install: the role cards are read-only.', 'Không cần cài gì: các thẻ vai trò chỉ để đọc.', '설치할 항목이 없습니다. 역할 카드는 읽기 전용입니다.', 'ไม่ต้องติดตั้งอะไร การ์ดบทบาทใช้สำหรับอ่านเท่านั้น'),
      T('Optional: Contoso Workshop Assistant from the earlier modules, for four sample prompts.', 'Tùy chọn: Contoso Workshop Assistant từ các module trước, cho bốn prompt mẫu.', '선택 사항: 예시 프롬프트 네 개에 사용할 이전 모듈의 Contoso Workshop Assistant', 'ไม่บังคับ: Contoso Workshop Assistant จากโมดูลก่อนหน้า สำหรับลองพรอมต์ตัวอย่างสี่รายการ')
    ],
    done: [
      T('I can find my role and open its card.', 'Tôi đã tìm và mở thẻ phù hợp với vai trò của mình.', '내 역할을 찾아 해당 카드를 열 수 있습니다.', 'ฉันค้นหาบทบาทของตัวเองและเปิดการ์ดได้'),
      T('I can say what my role owns and name one hand-off.', 'Tôi giải thích được mình phụ trách việc gì và nêu được một ví dụ về handoff.', '내 역할이 담당하는 일과 인계 사례 한 가지를 설명할 수 있습니다.', 'ฉันบอกได้ว่าบทบาทของฉันรับผิดชอบอะไรและยกตัวอย่างการส่งต่องานได้หนึ่งกรณี')
    ],
    facilitator: {
      minutes: 20,
      talkingPoints: [
        T(
          'Planning roles: TPM and BPM work mostly in Stages 2 to 5, the UX Designer in Stages 2, 3, 6 and 7. The BPM guide is in beta and the UX Designer pages disagree on stages, so both are labelled alpha.',
          'Nhóm lập kế hoạch: TPM và BPM chủ yếu tham gia từ giai đoạn 2 đến 5, còn UX Designer tham gia các giai đoạn 2, 3, 6 và 7. Hướng dẫn BPM vẫn ở bản beta, còn các trang về UX Designer liệt kê các giai đoạn không nhất quán, nên cả hai thẻ đều có nhãn alpha.',
          '기획 역할: TPM과 BPM은 주로 2~5단계에서, UX 디자이너는 2, 3, 6, 7단계에서 일합니다. BPM 가이드는 베타 버전이고 UX 디자이너는 페이지마다 단계가 달라 두 카드 모두 alpha로 표시됩니다.',
          'บทบาทด้านการวางแผน: TPM และ BPM ทำงานหลักในขั้นตอนที่ 2 ถึง 5 ส่วนนักออกแบบ UX ทำงานในขั้นตอนที่ 2, 3, 6 และ 7 คู่มือ BPM ยังเป็นรุ่นเบตา ส่วนเอกสารเกี่ยวกับนักออกแบบ UX ระบุขั้นตอนไม่ตรงกันในแต่ละหน้า การ์ดทั้งสองจึงมีป้าย alpha'
        ),
        T(
          'Engineering roles: the Engineer, Tech Lead and New Contributor cover the RPI phases. A New Contributor grows into an Engineer through four milestones.',
          'Nhóm kỹ thuật: Engineer, Tech Lead và New Contributor cùng đảm nhận các giai đoạn của RPI. New Contributor trải qua bốn cột mốc để trở thành Engineer.',
          '엔지니어링 역할: 엔지니어, 기술 리더, 신규 기여자가 RPI 단계를 담당합니다. 신규 기여자는 네 가지 마일스톤을 거쳐 엔지니어로 성장합니다.',
          'บทบาทด้านวิศวกรรม: วิศวกร หัวหน้าฝ่ายเทคนิค และผู้ร่วมพัฒนารายใหม่ทำงานในขั้นตอนต่าง ๆ ของ RPI ผู้ร่วมพัฒนารายใหม่จะก้าวสู่บทบาทวิศวกรเมื่อผ่านหมุดหมายทั้งสี่'
        ),
        T(
          'Trust, data and operations roles: Security Architect, Data Scientist and SRE / Operations. The security and investigation skills only assist; a confirmed breach goes to human-led incident command.',
          'Nhóm phụ trách an toàn, dữ liệu và vận hành gồm Security Architect, Data Scientist và SRE / Operations. Các skill bảo mật và điều tra chỉ hỗ trợ. Khi đã xác nhận có xâm nhập, phải chuyển vụ việc cho đội ứng phó sự cố do con người trực tiếp chỉ huy.',
          '신뢰, 데이터 및 운영을 담당하는 역할은 보안 아키텍트, 데이터 과학자, SRE / 운영 담당자입니다. 보안 및 조사 스킬은 보조 수단일 뿐입니다. 침해가 확인되면 사람이 지휘하는 사고 대응팀에 사건을 인계합니다.',
          'บทบาทด้านความน่าเชื่อถือ ข้อมูล และการปฏิบัติการ ได้แก่ สถาปนิกความปลอดภัย นักวิทยาศาสตร์ข้อมูล และ SRE / ฝ่ายปฏิบัติการ สกิลด้านความปลอดภัยและการสืบสวนเป็นเพียงตัวช่วย เมื่อยืนยันว่ามีการละเมิดความปลอดภัย ต้องส่งต่อให้ทีมรับมือเหตุการณ์ที่มีคนเป็นผู้สั่งการ'
        ),
        T(
          'Utility is a reference page, not a role. The stage lists on the cards show primary stages only. In every role a person stays in charge: skills assist, and people read, decide and approve.',
          'Utility là trang tham khảo, không phải một vai trò. Mỗi thẻ chỉ liệt kê các giai đoạn chính mà vai trò đó tham gia. Dù ở vai trò nào, người phụ trách vẫn phải đọc, quyết định và phê duyệt. Skill chỉ hỗ trợ.',
          'Utility는 역할이 아니라 참조 페이지입니다. 각 카드에는 해당 역할이 주로 참여하는 단계만 표시됩니다. 역할에 관계없이 내용을 읽고 결정하고 승인하는 주체는 사람입니다. 스킬은 그 과정을 도울 뿐입니다.',
          'Utility เป็นหน้าอ้างอิง ไม่ใช่บทบาท การ์ดแต่ละใบระบุเฉพาะขั้นตอนหลักที่บทบาทนั้นมีส่วนร่วม ไม่ว่าจะรับบทบาทใด คุณยังเป็นผู้รับผิดชอบในการอ่าน ตัดสินใจ และอนุมัติ สกิลเป็นเพียงตัวช่วย'
        )
      ],
      checkpoints: [
        T(
          'Checkpoint: go around the room: each person names their role and reads its responsibilities line aloud.',
          'Điểm kiểm tra: mời từng người lần lượt giới thiệu vai trò của mình và đọc to phần mô tả trách nhiệm trên thẻ.',
          '이해도 확인: 참가자들이 돌아가며 자신의 역할을 말하고 담당 업무가 적힌 줄을 소리 내어 읽게 하세요.',
          'ตรวจความเข้าใจ: ให้ผู้เข้าร่วมผลัดกันบอกบทบาทของตนและอ่านบรรทัดที่ระบุหน้าที่รับผิดชอบออกเสียง'
        ),
        T('Checkpoint: ask two people to name a hand-off between their roles.', 'Điểm kiểm tra: mời hai người nêu một ví dụ về handoff giữa hai vai trò của họ.', '이해도 확인: 두 사람에게 각자의 역할 사이에서 어떤 일을 인계하는지 한 가지 말해 달라고 하세요.', 'ตรวจความเข้าใจ: ขอให้ผู้เข้าร่วมสองคนยกตัวอย่างการส่งต่องานระหว่างบทบาทของตนหนึ่งกรณี'),
        T('Checkpoint: ask which role cards are labelled alpha, and why.', 'Điểm kiểm tra: hỏi những thẻ vai trò nào được gắn nhãn alpha, và vì sao.', '이해도 확인: 어떤 역할 카드에 alpha 표시가 있는지, 그 이유는 무엇인지 물어보세요.', 'ตรวจความเข้าใจ: ถามว่าการ์ดบทบาทใดติดป้าย alpha และเพราะอะไร')
      ]
    },
    steps: [
      /* Overview */
      {
        id: 'roles-overview',
        optional: true,
        title: T('Optional: find your role and the lifecycle stages', 'Tùy chọn: xác định vai trò của bạn trong vòng đời dự án', '선택 사항: 내 역할과 수명 주기 단계 찾기', 'ไม่บังคับ: ค้นหาบทบาทของคุณและขั้นตอนในวงจรงาน'),
        summary: T(
          'See the nine lifecycle stages and which roles work in each one, then pick the card that fits what you do.',
          'Xem chín giai đoạn của vòng đời dự án và những vai trò tham gia từng giai đoạn, rồi chọn thẻ phù hợp với công việc của bạn.',
          '수명 주기 9단계와 각 단계에 참여하는 역할을 살펴본 다음 자신의 업무에 맞는 카드를 고르세요.',
          'ดูทั้งเก้าขั้นตอนของวงจรงานและบทบาทที่ทำงานในแต่ละขั้น แล้วเลือกการ์ดที่ตรงกับงานของคุณ'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The stage names, the "I want to..." table and the collaboration patterns were compared with the roles index and the lifecycle page.',
            'Đã đối chiếu tên các giai đoạn, bảng "I want to..." và các cách phối hợp với trang tổng hợp vai trò và trang vòng đời dự án.',
            '단계 이름, ‘하고 싶은 일’ 표, 협업 방식을 역할 색인 및 수명 주기 페이지와 대조했습니다.',
            'ตรวจเทียบชื่อขั้นตอน ตาราง “ฉันต้องการ...” และรูปแบบการทำงานร่วมกันกับดัชนีบทบาทและหน้าวงจรงานแล้ว'
          ),
          source: 'urlRolesIndex',
          verified: VERIFIED
        },
        blocks: [
          {
            type: 'expect',
            scene: 'role-stage-map',
            text: T(
              'The chart lines up the nine lifecycle stages with the roles that have each one as a primary stage.',
              'Biểu đồ cho biết ở mỗi giai đoạn trong chín giai đoạn của vòng đời dự án, những vai trò nào tham gia chính.',
              '프로젝트 수명 주기 9단계마다 어떤 역할이 주로 참여하는지 차트에서 확인하세요.',
              'แผนภูมิแสดงวงจรงานทั้งเก้าขั้นตอน พร้อมระบุว่าแต่ละขั้นตอนมีบทบาทใดเข้ามาทำงานเป็นหลัก'
            )
          },
          {
            type: 'table',
            label: T('Which card should I open?', 'Tôi nên mở thẻ nào?', '어떤 카드를 열어야 할까요?', 'ควรเปิดการ์ดใบไหน'),
            head: [T('I want to...', 'Tôi muốn...', '하고 싶은 일', 'ฉันต้องการ...'), T('Open this card', 'Mở thẻ này', '열어 볼 카드', 'เปิดการ์ดนี้')],
            rows: [
              row('Write code, implement features, or fix bugs', 'Viết code, triển khai tính năng hoặc sửa lỗi', '코드 작성, 기능 구현 또는 버그 수정', 'เขียนโค้ด พัฒนาฟีเจอร์ หรือแก้บั๊ก', 'engineer', 'Engineer'),
              row('Plan projects, manage requirements, or track work', 'Lập kế hoạch dự án, quản lý yêu cầu hoặc theo dõi công việc', '프로젝트 계획, 요구 사항 관리 또는 작업 추적', 'วางแผนโครงการ จัดการข้อกำหนด หรือติดตามงาน', 'tpm', 'TPM'),
              row('Design architecture, review code, or set standards', 'Thiết kế kiến trúc, review code hoặc đặt ra tiêu chuẩn', '아키텍처 설계, 코드 검토 또는 표준 수립', 'ออกแบบสถาปัตยกรรม ตรวจทานโค้ด หรือกำหนดมาตรฐาน', 'tech-lead', 'Tech Lead'),
              row('Assess security, create security models, or review compliance', 'Đánh giá bảo mật, tạo security model hoặc review việc tuân thủ', '보안 평가, 보안 모델 작성 또는 규정 준수 검토', 'ประเมินความปลอดภัย สร้างแบบจำลองความปลอดภัย หรือตรวจการปฏิบัติตามข้อกำหนด', 'security-architect', 'Security Architect'),
              row('Analyze data, build notebooks, or create dashboards', 'Phân tích dữ liệu, xây notebook hoặc tạo dashboard', '데이터 분석, 노트북 작성 또는 대시보드 만들기', 'วิเคราะห์ข้อมูล สร้างสมุดบันทึก หรือสร้างแดชบอร์ด', 'data-scientist', 'Data Scientist'),
              row('Run Design Thinking workshops, design user experiences, or test prototypes', 'Chạy workshop Design Thinking, thiết kế trải nghiệm người dùng hoặc test prototype', 'Design Thinking 워크숍 진행, 사용자 경험 설계 또는 프로토타입 테스트', 'จัดเวิร์กช็อป Design Thinking ออกแบบประสบการณ์ผู้ใช้ หรือทดสอบต้นแบบ', 'ux-designer', 'UX Designer'),
              row('Manage infrastructure, handle incidents, or deploy', 'Quản lý hạ tầng, xử lý sự cố hoặc triển khai', '인프라 관리, 인시던트 대응 또는 배포', 'จัดการโครงสร้างพื้นฐาน รับมือเหตุการณ์ หรือนำระบบขึ้นใช้งาน', 'sre-operations', 'SRE / Operations'),
              row('Define business outcomes or manage stakeholder alignment', 'Xác định kết quả kinh doanh hoặc giúp các stakeholder thống nhất mục tiêu', '비즈니스 성과 정의 또는 이해관계자 간 의견 조율', 'กำหนดผลลัพธ์ทางธุรกิจหรือประสานผู้มีส่วนได้ส่วนเสียให้เห็นตรงกัน', 'bpm', 'BPM'),
              row('Get started contributing to the project', 'Bắt đầu đóng góp cho dự án', '프로젝트에 처음 기여하기', 'เริ่มมีส่วนร่วมในโครงการ', 'new-contributor', 'New Contributor'),
              row('Use cross-cutting utilities (workflow state, docs, media)', 'Sử dụng tiện ích chung (trạng thái workflow, tài liệu, media)', '여러 역할에 공통으로 쓰이는 유틸리티 사용(워크플로 상태, 문서, 미디어)', 'ใช้เครื่องมือร่วมข้ามบทบาท (สถานะเวิร์กโฟลว์ เอกสาร สื่อ)', 'utility', 'Utility')
            ]
          },
          {
            type: 'text',
            text: T(
              'Roles often work together. The HVE role guides name five common patterns:',
              'Các vai trò thường phối hợp với nhau. Hướng dẫn theo vai trò của HVE nêu năm cách phối hợp phổ biến:',
              '여러 역할이 함께 일하는 경우가 많습니다. HVE 역할 가이드에서는 흔히 볼 수 있는 협업 방식 다섯 가지를 소개합니다.',
              'บทบาทต่าง ๆ มักทำงานร่วมกัน คู่มือบทบาท HVE ระบุรูปแบบที่พบบ่อยห้าแบบดังนี้'
            )
          },
          {
            type: 'list',
            items: [
              T(
                '**Engineers and Tech Leads:** feature work with architecture review, standards and implementation guidance.',
                '**Engineer và Tech Lead:** cùng phát triển tính năng, trong đó Tech Lead review kiến trúc, đặt ra tiêu chuẩn và hướng dẫn triển khai.',
                '**엔지니어와 기술 리더:** 기능 개발과 함께 아키텍처를 검토하고 표준과 구현 지침을 제공합니다.',
                '**วิศวกรและหัวหน้าฝ่ายเทคนิค:** พัฒนาฟีเจอร์ควบคู่กับการตรวจทานสถาปัตยกรรม การกำหนดมาตรฐาน และการให้แนวทางพัฒนา'
              ),
              T(
                '**TPMs and Security Architects:** secure launches that combine requirements, security model analysis and compliance checks.',
                '**TPM và Security Architect:** ra mắt an toàn, kết hợp yêu cầu, phân tích security model và kiểm tra tuân thủ.',
                '**TPM과 보안 아키텍트:** 요구 사항, 보안 모델 분석, 규정 준수 점검을 결합해 안전하게 출시합니다.',
                '**TPM และสถาปนิกความปลอดภัย:** เปิดตัวอย่างปลอดภัยโดยผสานข้อกำหนด การวิเคราะห์แบบจำลองความปลอดภัย และการตรวจการปฏิบัติตามข้อกำหนด'
              ),
              T(
                '**Data Scientists and Engineers:** analytics pipelines, from data specification and notebook prototypes to production integration.',
                '**Data Scientist và Engineer:** cùng xây dựng pipeline phân tích, từ viết đặc tả dữ liệu và tạo notebook mẫu đến tích hợp vào production.',
                '**데이터 과학자와 엔지니어:** 데이터 명세와 노트북 프로토타입부터 프로덕션 통합까지 분석 파이프라인을 함께 구축합니다.',
                '**นักวิทยาศาสตร์ข้อมูลและวิศวกร:** สร้างไปป์ไลน์การวิเคราะห์ตั้งแต่ระบุข้อกำหนดข้อมูลและทำต้นแบบในสมุดบันทึกไปจนถึงผสานเข้ากับระบบจริง'
              ),
              T(
                '**New Contributors to Engineers:** onboarding grows from guided workflows to autonomous engineering.',
                '**New Contributor lên Engineer:** người mới bắt đầu với workflow có hướng dẫn rồi dần tự đảm nhận công việc kỹ thuật.',
                '**신규 기여자에서 엔지니어로:** 처음에는 안내에 따라 워크플로를 진행하다가 점차 엔지니어링 업무를 스스로 맡게 됩니다.',
                '**จากผู้ร่วมพัฒนารายใหม่สู่วิศวกร:** เริ่มจากทำตามเวิร์กโฟลว์ที่มีคำแนะนำในช่วงเริ่มงาน จนทำงานวิศวกรรมได้ด้วยตนเอง'
              ),
              T(
                '**UX Designers and Engineers:** validated Design Thinking concepts feed RPI implementation workflows.',
                '**UX Designer và Engineer:** đưa những ý tưởng đã được kiểm chứng qua Design Thinking vào workflow triển khai của RPI.',
                '**UX 디자이너와 엔지니어:** Design Thinking으로 검증한 콘셉트를 RPI 구현 워크플로에 반영합니다.',
                '**นักออกแบบ UX และวิศวกร:** นำแนวคิดที่ผ่านการตรวจสอบด้วย Design Thinking ไปใช้ในเวิร์กโฟลว์การพัฒนาของ RPI'
              )
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            title: T('No UI Designer or Project Manager guide', 'Không có hướng dẫn riêng cho UI Designer hay Project Manager', 'UI 디자이너 또는 프로젝트 관리자 가이드 없음', 'ไม่มีคู่มือสำหรับนักออกแบบ UI หรือผู้จัดการโครงการ'),
            text: T(
              'The HVE role guides list no UI Designer or Project Manager role. The closest guides are [UX Designer](#roles-ux-designer), [TPM](#roles-tpm) and [BPM](#roles-bpm). Utility is a reference page, not a role.',
              'HVE không có hướng dẫn riêng cho UI Designer hay Project Manager. Các vai trò gần nhất là [UX Designer](#roles-ux-designer), [TPM](#roles-tpm) và [BPM](#roles-bpm). Utility là trang tham khảo, không phải một vai trò.',
              'HVE 역할 가이드에는 UI 디자이너나 프로젝트 관리자 역할이 없습니다. 가장 가까운 가이드는 [UX 디자이너](#roles-ux-designer), [TPM](#roles-tpm), [BPM](#roles-bpm)입니다. Utility는 역할이 아니라 참조 페이지입니다.',
              'คู่มือบทบาท HVE ไม่มีบทบาทนักออกแบบ UI หรือผู้จัดการโครงการ คู่มือที่ใกล้เคียงที่สุดคือ [นักออกแบบ UX](#roles-ux-designer), [TPM](#roles-tpm) และ [BPM](#roles-bpm) ส่วน Utility เป็นหน้าอ้างอิง ไม่ใช่บทบาท'
            )
          },
          {
            type: 'check',
            id: 'roles-overview-found',
            kind: 'verify',
            label: T('I can find my role in the table and open its card.', 'Tôi đã tìm thấy vai trò của mình trong bảng và mở thẻ tương ứng.', '표에서 내 역할을 찾아 해당 카드를 열 수 있습니다.', 'ฉันค้นหาบทบาทของตัวเองในตารางและเปิดการ์ดได้')
          }
        ]
      },

      /* TPM */
      {
        id: 'roles-tpm',
        optional: true,
        title: roleTitle('tpm', 'TPM'),
        summary: T(
          'A TPM plans the work: Stages 2 to 5 and 8, from research and requirements to the backlog and sprints.',
          'TPM lập kế hoạch công việc ở các giai đoạn 2 đến 5 và 8, từ nghiên cứu và xác định yêu cầu đến quản lý backlog và lập kế hoạch sprint.',
          'TPM은 2~5단계와 8단계에서 조사와 요구 사항부터 백로그와 스프린트까지 업무를 계획합니다.',
          'TPM วางแผนงานในขั้นตอนที่ 2 ถึง 5 และ 8 ตั้งแต่การค้นคว้าและข้อกำหนดไปจนถึงแบ็กล็อกและสปรินต์'
        ),
        verification: documented('TPM', 'urlRoleTpm'),
        blocks: [guide(
          'tpm', 'urlRoleTpm',
          ifYou('drive project planning, manage requirements, coordinate sprints, triage backlogs, or bridge business needs to technical delivery.', 'chủ trì việc lập kế hoạch dự án, quản lý yêu cầu, điều phối sprint, phân loại backlog hoặc kết nối nhu cầu kinh doanh với công việc của nhóm kỹ thuật.', '프로젝트 계획을 주도하거나, 요구 사항을 관리하거나, 스프린트를 조율하거나, 백로그를 분류하거나, 비즈니스 요구를 기술 구현으로 연결한다면 이 카드를 여세요.', 'เปิดการ์ดนี้หากคุณเป็นผู้นำการวางแผนโครงการ จัดการข้อกำหนด ประสานงานสปรินต์ คัดแยกงานในแบ็กล็อก หรือเชื่อมโยงความต้องการทางธุรกิจกับการส่งมอบงานด้านเทคนิค'),
          T(
            'A TPM turns research into requirements and a backlog, then keeps delivery on track.',
            'TPM chuyển kết quả nghiên cứu thành yêu cầu và các mục trong backlog, sau đó theo sát để bảo đảm tiến độ.',
            'TPM은 조사 결과를 요구 사항과 백로그로 구체화하고 계획대로 납품하도록 관리합니다.',
            'TPM แปลงผลการค้นคว้าเป็นข้อกำหนดและแบ็กล็อก แล้วดูแลให้ส่งมอบงานตามแผน'
          ),
          [
            S(2, 'Research the problem with `{{skill:rpi}} phase=research` and map the work with `{{skill:backlog}} mode=plan discover`.', 'Nghiên cứu vấn đề bằng `{{skill:rpi}} phase=research` và khảo sát công việc bằng `{{skill:backlog}} mode=plan discover`.', '`{{skill:rpi}} phase=research`로 문제를 조사하고 `{{skill:backlog}} mode=plan discover`로 작업의 전체 구성을 파악하세요.', 'ค้นคว้าปัญหาด้วย `{{skill:rpi}} phase=research` แล้ววางผังงานด้วย `{{skill:backlog}} mode=plan discover`'),
            S(3, 'Write requirements with `{{skill:requirements}} mode=brd`, then `mode=prd`.', 'Viết yêu cầu bằng `{{skill:requirements}} mode=brd`, rồi `mode=prd`.', '`{{skill:requirements}} mode=brd`에 이어 `mode=prd`로 요구 사항을 작성하세요.', 'เขียนข้อกำหนดด้วย `{{skill:requirements}} mode=brd` แล้วตามด้วย `mode=prd`'),
            S(4, 'Break the work down with the read-only `{{skill:backlog}} mode=decompose`; a reviewed handoff then applies it.', 'Chia nhỏ công việc bằng `{{skill:backlog}} mode=decompose` (chỉ đọc). Sau đó, chỉ áp dụng kết quả qua bước handoff đã được review.', '읽기 전용인 `{{skill:backlog}} mode=decompose`로 작업을 나누세요. 실제 변경은 검토를 마친 뒤 인계 과정에서 적용합니다.', 'แบ่งงานเป็นงานย่อยด้วย `{{skill:backlog}} mode=decompose` ซึ่งทำงานแบบอ่านอย่างเดียว จากนั้นจึงนำผลไปใช้ในขั้นตอนส่งต่องานที่ผ่านการตรวจทานแล้ว'),
            S(5, 'Triage and plan sprints with `{{skill:backlog}} mode=plan`. It only plans: a separate `mode=execute run` applies the changes.', 'Phân loại công việc và lập kế hoạch sprint bằng `{{skill:backlog}} mode=plan`. Lệnh này chỉ lập kế hoạch. Muốn áp dụng thay đổi, bạn phải chạy riêng `mode=execute run`.', '`{{skill:backlog}} mode=plan`으로 작업을 분류하고 스프린트를 계획하세요. 이 명령은 계획만 세웁니다. 변경 사항은 별도로 `mode=execute run`을 실행해 적용합니다.', 'คัดแยกงานและวางแผนสปรินต์ด้วย `{{skill:backlog}} mode=plan` คำสั่งนี้ใช้วางแผนเท่านั้น ต้องรัน `mode=execute run` แยกต่างหากเพื่อใช้การเปลี่ยนแปลง'),
            S(8, 'Update work items, close milestones and track delivery.', 'Cập nhật work item, đóng các cột mốc và theo dõi tiến độ bàn giao.', '작업 항목을 업데이트하고 마일스톤을 마감하며 작업 진행 상황을 추적하세요.', 'อัปเดตรายการงาน ปิดหมุดหมาย และติดตามการส่งมอบ')
          ],
          ['requirements', 'backlog', 'design-thinking', 'ux-design', 'engagement-reporting', 'rpi'],
          null,
          [
            T('Owns the requirements documents and the shape of the backlog.', 'Chịu trách nhiệm về tài liệu yêu cầu và cấu trúc backlog.', '요구 사항 문서와 백로그 구성을 책임집니다.', 'รับผิดชอบเอกสารข้อกำหนดและโครงสร้างแบ็กล็อก'),
            T('Decides how work is triaged and sequenced into sprints.', 'Quyết định cách phân loại công việc và xếp vào các sprint.', '작업을 어떻게 분류하고 어떤 순서로 스프린트에 배정할지 결정합니다.', 'ตัดสินใจว่าจะคัดแยกและจัดลำดับงานเข้าสปรินต์อย่างไร'),
            T('Reviews each proposed work item change before it is applied.', 'Review từng thay đổi work item được đề xuất trước khi áp dụng.', '제안된 작업 항목 변경 사항을 적용하기 전에 하나씩 검토합니다.', 'ตรวจทานข้อเสนอแก้ไขรายการงานแต่ละรายการก่อนนำไปใช้'),
            T('Tracks delivery and closes out milestones.', 'Theo dõi tiến độ bàn giao và đóng các cột mốc.', '작업 진행 상황을 추적하고 마일스톤을 마감합니다.', 'ติดตามการส่งมอบและปิดหมุดหมาย')
          ],
          [
            H('engineer', 'Decomposed work items flow into the Engineer\'s RPI planning.', 'Engineer dùng các work item đã chia nhỏ để lập kế hoạch trong RPI.', '세분화한 작업 항목은 엔지니어의 RPI 계획 수립에 활용됩니다.', 'รายการงานที่แยกย่อยแล้วจะส่งต่อไปใช้ในการวางแผน RPI ของวิศวกร'),
            H('security-architect', 'Secure launches pair requirements gathering with security model analysis and compliance checks.', 'Ra mắt an toàn cần kết hợp thu thập yêu cầu với phân tích security model và kiểm tra tuân thủ.', '안전한 출시를 위해 요구 사항 수집과 함께 보안 모델 분석 및 규정 준수 점검을 진행합니다.', 'การเปิดตัวอย่างปลอดภัยต้องรวบรวมข้อกำหนดควบคู่กับการวิเคราะห์แบบจำลองความปลอดภัยและตรวจการปฏิบัติตามข้อกำหนด')
          ],
          ['plan-run-phase-plan', 'plan-answer-decision', 'skills-more-skills']
        )].concat(
          sample(
            '{{skill:requirements}} mode=brd Draft requirements for trainers to correct outdated workshop information. Include acceptance criteria for citations. Do not edit code.',
            '{{skill:requirements}} mode=brd Soạn yêu cầu để giảng viên sửa thông tin workshop đã cũ. Thêm tiêu chí nghiệm thu nguồn trích dẫn. Không sửa code.',
            '{{skill:requirements}} mode=brd 강사가 오래된 워크숍 정보를 수정할 수 있도록 요구 사항 초안을 작성해 주세요. 출처 표기에 대한 인수 기준을 포함하세요. 코드는 수정하지 마세요.',
            '{{skill:requirements}} mode=brd ร่างข้อกำหนดเพื่อให้วิทยากรแก้ไขข้อมูลเวิร์กช็อปที่ล้าสมัยได้ ระบุเกณฑ์การยอมรับสำหรับการอ้างอิงแหล่งที่มาด้วย อย่าแก้ไขโค้ด'
          ),
          ownsCheck('roles-tpm')
        )
      },

      /* BPM */
      {
        id: 'roles-bpm',
        optional: true,
        title: roleTitle('bpm', 'BPM'),
        summary: T(
          'A BPM works on the business side: Stages 2 to 5, from discovery and the BRD to program milestones and user stories.',
          'BPM phụ trách mảng kinh doanh ở các giai đoạn 2 đến 5, từ tìm hiểu nhu cầu và soạn BRD đến xác định các cột mốc của chương trình và viết user story.',
          'BPM은 2~5단계에서 초기 탐색과 BRD부터 프로그램 마일스톤과 사용자 스토리까지 비즈니스 측면을 담당합니다.',
          'BPM ดูแลงานด้านธุรกิจในขั้นตอนที่ 2 ถึง 5 ตั้งแต่การสำรวจเบื้องต้นและ BRD ไปจนถึงหมุดหมายของแผนงานและเรื่องราวของผู้ใช้'
        ),
        verification: alpha(
          T(
            'The HVE page marks the BPM guide as beta. Its "BPM vs TPM" table lists Stages 2 to 4 for the BPM and 2 to 8 for the TPM, while the indexes and its walkthrough list 2 to 5, and the TPM page lists 2 to 5 and 8; this card follows the indexes and the TPM page.',
            'HVE đánh dấu hướng dẫn BPM là beta. Bảng "BPM vs TPM" ghi BPM tham gia giai đoạn 2 đến 4 và TPM tham gia giai đoạn 2 đến 8. Trong khi đó, các trang tổng hợp và phần walkthrough ghi giai đoạn 2 đến 5, còn trang TPM ghi giai đoạn 2 đến 5 và 8. Thẻ này theo các trang tổng hợp và trang TPM.',
            'HVE 페이지에는 BPM 가이드가 베타로 표시됩니다. 이 페이지의 ‘BPM vs TPM’ 표는 BPM에 2~4단계, TPM에 2~8단계를 명시하지만, 색인과 이 페이지의 단계별 안내에서는 2~5단계를, TPM 페이지에서는 2~5단계와 8단계를 명시합니다. 이 카드는 색인과 TPM 페이지를 따릅니다.',
            'หน้า HVE ระบุว่าคู่มือ BPM เป็นรุ่นเบตา ตาราง “BPM vs TPM” ระบุขั้นตอนที่ 2 ถึง 4 สำหรับ BPM และ 2 ถึง 8 สำหรับ TPM แต่ดัชนีและคำแนะนำทีละขั้นในหน้านั้นระบุ 2 ถึง 5 ส่วนหน้า TPM ระบุ 2 ถึง 5 และ 8 การ์ดนี้ยึดตามดัชนีและหน้า TPM'
          ),
          'urlRoleBpm'
        ),
        blocks: [guide(
          'bpm', 'urlRoleBpm',
          ifYou('define business outcomes, manage stakeholder alignment, or turn business needs into program-level plans.', 'xác định kết quả kinh doanh, giữ sự đồng thuận của các stakeholder hoặc biến nhu cầu kinh doanh thành kế hoạch cấp chương trình.', '비즈니스 성과를 정의하거나, 이해관계자 간 의견을 조율하거나, 비즈니스 요구를 프로그램 수준의 계획으로 구체화한다면 이 카드를 여세요.', 'เปิดการ์ดนี้หากคุณกำหนดผลลัพธ์ทางธุรกิจ ประสานผู้มีส่วนได้ส่วนเสียให้เห็นตรงกัน หรือแปลงความต้องการทางธุรกิจเป็นแผนระดับแผนงาน'),
          T(
            'A BPM works at the business end of the lifecycle and shares planning and backlog skills with the TPM. The HVE guide is in beta.',
            'BPM phụ trách mảng kinh doanh trong vòng đời dự án và dùng chung các skill lập kế hoạch, quản lý backlog với TPM. Hướng dẫn BPM của HVE vẫn ở bản beta.',
            'BPM은 프로젝트 수명 주기에서 비즈니스 영역을 맡으며, 계획 수립과 백로그 관리에 TPM과 같은 스킬을 사용합니다. HVE의 BPM 가이드는 베타 버전입니다.',
            'BPM ดูแลงานด้านธุรกิจตลอดวงจรงาน โดยใช้สกิลวางแผนและจัดการแบ็กล็อกชุดเดียวกับ TPM คู่มือ BPM ของ HVE ยังเป็นรุ่นเบตา'
          ),
          [
            S(2, 'Research with `{{skill:rpi}} phase=research` and turn meeting notes into requirements with `{{skill:requirements}} mode=meeting-intake`.', 'Nghiên cứu bằng `{{skill:rpi}} phase=research` và biến ghi chú cuộc họp thành yêu cầu bằng `{{skill:requirements}} mode=meeting-intake`.', '`{{skill:rpi}} phase=research`로 조사하고 `{{skill:requirements}} mode=meeting-intake`로 회의 메모를 요구 사항으로 정리하세요.', 'ค้นคว้าด้วย `{{skill:rpi}} phase=research` แล้วแปลงบันทึกการประชุมเป็นข้อกำหนดด้วย `{{skill:requirements}} mode=meeting-intake`'),
            S(3, 'Write business requirements with `{{skill:requirements}} mode=brd`; `mode=hypothesis` and `mode=proposal` are advisory.', 'Viết yêu cầu kinh doanh bằng `{{skill:requirements}} mode=brd`; `mode=hypothesis` và `mode=proposal` mang tính tham vấn.', '`{{skill:requirements}} mode=brd`로 비즈니스 요구 사항을 작성하세요. `mode=hypothesis`와 `mode=proposal`은 조언만 제공합니다.', 'เขียนข้อกำหนดทางธุรกิจด้วย `{{skill:requirements}} mode=brd` ส่วน `mode=hypothesis` และ `mode=proposal` ให้คำแนะนำเท่านั้น'),
            S(4, 'Break business objectives into program milestones.', 'Chia mục tiêu kinh doanh thành các cột mốc của chương trình.', '비즈니스 목표를 프로그램 마일스톤 단위로 나누세요.', 'แยกเป้าหมายทางธุรกิจออกเป็นหมุดหมายของแผนงาน'),
            S(5, 'Groom user stories with acceptance criteria using `{{skill:backlog}} mode=groom`.', 'Tinh chỉnh user story và tiêu chí nghiệm thu bằng `{{skill:backlog}} mode=groom`.', '`{{skill:backlog}} mode=groom`으로 사용자 스토리에 인수 기준을 포함해 다듬으세요.', 'ใช้ `{{skill:backlog}} mode=groom` เพื่อปรับเรื่องราวของผู้ใช้ให้ชัดเจนพร้อมเกณฑ์การยอมรับ')
          ],
          ['requirements', 'engagement-reporting', 'backlog', 'rpi', 'ux-design', 'design-thinking', 'git-workflow'],
          null,
          [
            T('Owns the link from business outcomes to program milestones.', 'Chịu trách nhiệm gắn từng cột mốc của chương trình với kết quả kinh doanh cần đạt.', '비즈니스 성과와 프로그램 마일스톤을 연결하는 일을 책임집니다.', 'รับผิดชอบการเชื่อมโยงผลลัพธ์ทางธุรกิจกับหมุดหมายของแผนงาน'),
            T('Aligns stakeholders and records their decisions as requirements.', 'Giúp các stakeholder thống nhất ý kiến và ghi lại quyết định của họ dưới dạng yêu cầu.', '이해관계자 간 의견을 조율하고 이들의 결정을 요구 사항으로 기록합니다.', 'ประสานผู้มีส่วนได้ส่วนเสียให้เห็นตรงกันและบันทึกการตัดสินใจเป็นข้อกำหนด'),
            T('Writes the user stories that planning starts from.', 'Viết các user story làm điểm xuất phát cho việc lập kế hoạch.', '계획 수립의 출발점이 되는 사용자 스토리를 작성합니다.', 'เขียนเรื่องราวของผู้ใช้ที่เป็นจุดเริ่มต้นในการวางแผน')
          ],
          [
            H('tpm', 'The TPM covers Stages 2 to 5 and 8 with deeper technical involvement and decomposes business requirements into work items.', 'TPM tham gia sâu hơn vào phần kỹ thuật ở các giai đoạn 2 đến 5 và 8, đồng thời chia yêu cầu kinh doanh thành các work item.', 'TPM은 2~5단계와 8단계에서 기술적인 부분에 더 깊이 관여하며 비즈니스 요구 사항을 작업 항목으로 세분화합니다.', 'TPM มีส่วนร่วมด้านเทคนิคเชิงลึกกว่าในขั้นตอนที่ 2 ถึง 5 และ 8 และแยกข้อกำหนดทางธุรกิจออกเป็นรายการงาน'),
            H('security-architect', 'Business requirements include compliance and security constraints; security plans check they are achievable.', 'Yêu cầu kinh doanh gồm các ràng buộc về tuân thủ và bảo mật; kế hoạch bảo mật kiểm tra xem chúng có khả thi không.', '비즈니스 요구 사항에는 규정 준수와 보안 관련 제약이 포함됩니다. 보안 계획에서는 이 제약을 충족할 수 있는지 확인합니다.', 'ข้อกำหนดทางธุรกิจรวมถึงข้อจำกัดด้านการปฏิบัติตามกฎและความปลอดภัย แผนความปลอดภัยจะตรวจว่าทำตามข้อจำกัดเหล่านี้ได้จริงหรือไม่')
          ],
          ['frame-run-phase-research', 'skills-more-skills']
        ), ownsCheck('roles-bpm')]
      },

      /* Engineer */
      {
        id: 'roles-engineer',
        optional: true,
        title: roleTitle('engineer', 'Engineer'),
        summary: T(
          'An Engineer researches, plans, builds and reviews each change: Stages 2, 3, 6, 7 and 8.',
          'Engineer nghiên cứu, lập kế hoạch, xây dựng và review từng thay đổi: Stage 2, 3, 6, 7 và 8.',
          '엔지니어는 2, 3, 6, 7, 8단계에서 변경 사항별로 조사, 계획, 구현, 검토를 수행합니다.',
          'วิศวกรค้นคว้า วางแผน พัฒนา และตรวจทานการเปลี่ยนแปลงแต่ละรายการในขั้นตอนที่ 2, 3, 6, 7 และ 8'
        ),
        verification: documented('Engineer', 'urlRoleEngineer'),
        blocks: [guide(
          'engineer', 'urlRoleEngineer',
          ifYou('write code, implement features, or fix bugs with the RPI workflow.', 'viết code, triển khai tính năng hoặc sửa lỗi bằng quy trình RPI.', 'RPI 워크플로로 코드를 작성하거나 기능을 구현하거나 버그를 수정한다면 이 카드를 여세요.', 'เปิดการ์ดนี้หากคุณใช้เวิร์กโฟลว์ RPI เพื่อเขียนโค้ด พัฒนาฟีเจอร์ หรือแก้บั๊ก'),
          T(
            'An Engineer researches, plans, implements and reviews each change in RPI phases, then moves it forward with git.',
            'Engineer nghiên cứu, lập kế hoạch, triển khai và review từng thay đổi theo các giai đoạn của RPI, rồi dùng Git để thực hiện các bước tiếp theo.',
            '엔지니어는 RPI 단계에 따라 변경 사항을 조사하고 계획을 세운 뒤 구현하고 검토합니다. 이후에는 Git으로 변경 사항을 관리합니다.',
            'วิศวกรค้นคว้า วางแผน พัฒนา และตรวจทานการเปลี่ยนแปลงแต่ละรายการตามขั้นตอนของ RPI จากนั้นใช้ Git จัดการการเปลี่ยนแปลงต่อ'
          ),
          [
            S(2, 'Research the codebase with `{{skill:rpi}} phase=research`.', 'Nghiên cứu codebase bằng `{{skill:rpi}} phase=research`.', '`{{skill:rpi}} phase=research`로 코드베이스를 조사하세요.', 'สำรวจโค้ดเบสด้วย `{{skill:rpi}} phase=research`'),
            S(3, 'Plan the change with `{{skill:rpi}} phase=plan`.', 'Lập kế hoạch cho thay đổi bằng `{{skill:rpi}} phase=plan`.', '`{{skill:rpi}} phase=plan`으로 변경을 계획하세요.', 'วางแผนการเปลี่ยนแปลงด้วย `{{skill:rpi}} phase=plan`'),
            S(6, 'Implement with `{{skill:rpi}} phase=implement` or `phase=full`. The RPI Workflow canvas is optional.', 'Triển khai bằng `{{skill:rpi}} phase=implement` hoặc `phase=full`. Canvas RPI Workflow là tùy chọn.', '`{{skill:rpi}} phase=implement` 또는 `phase=full`로 구현하세요. RPI Workflow 캔버스는 선택 사항입니다.', 'ลงมือพัฒนาด้วย `{{skill:rpi}} phase=implement` หรือ `phase=full` จะใช้แคนวาส RPI Workflow หรือไม่ก็ได้'),
            S(7, 'Review with `{{skill:rpi}} phase=review` and `{{skill:code-review}}`. The Code Review canvas is optional.', 'Review bằng `{{skill:rpi}} phase=review` và `{{skill:code-review}}`. Canvas Code Review là tùy chọn.', '`{{skill:rpi}} phase=review`와 `{{skill:code-review}}`로 검토하세요. Code Review 캔버스는 선택 사항입니다.', 'ตรวจทานด้วย `{{skill:rpi}} phase=review` และ `{{skill:code-review}}` จะใช้แคนวาส Code Review หรือไม่ก็ได้'),
            S(8, 'Commit, open a pull request and merge with `{{skill:git-workflow}} mode=commit`, `mode=pr-github` and `mode=merge`.', 'Commit, mở pull request và merge bằng `{{skill:git-workflow}} mode=commit`, `mode=pr-github` và `mode=merge`.', '`{{skill:git-workflow}} mode=commit`, `mode=pr-github`, `mode=merge`로 차례로 커밋하고 pull request를 열고 병합하세요.', 'คอมมิต เปิด pull request และผสานด้วย `{{skill:git-workflow}} mode=commit`, `mode=pr-github` และ `mode=merge` ตามลำดับ')
          ],
          ['rpi', 'code-review', 'git-workflow', 'hve-builder'],
          ['rpi-workflow', 'code-review'],
          [
            T('Owns a change from research to a merged pull request.', 'Chịu trách nhiệm về từng thay đổi từ lúc nghiên cứu đến khi merge pull request.', '조사부터 pull request 병합까지 변경 사항을 책임집니다.', 'รับผิดชอบการเปลี่ยนแปลงตั้งแต่ค้นคว้าจนผสาน pull request สำเร็จ'),
            T('Decides how to build the change inside the agreed plan.', 'Quyết định cách triển khai thay đổi trong phạm vi kế hoạch đã thống nhất.', '합의한 계획 안에서 변경 사항을 구현할 방법을 결정합니다.', 'ตัดสินใจว่าจะพัฒนาการเปลี่ยนแปลงอย่างไรภายใต้แผนที่ตกลงกันไว้'),
            T('Reads each review finding and decides what to accept.', 'Đọc từng phát hiện trong báo cáo review và quyết định chấp nhận phát hiện nào.', '검토 결과를 하나씩 읽고 무엇을 수용할지 결정합니다.', 'อ่านข้อค้นพบจากการตรวจทานทีละข้อแล้วตัดสินใจว่าจะยอมรับข้อใด'),
            T('Follows the standards and design decisions of the Tech Lead.', 'Tuân theo các tiêu chuẩn và quyết định thiết kế của Tech Lead.', '기술 리더가 정한 표준과 설계 결정을 따릅니다.', 'ปฏิบัติตามมาตรฐานและการตัดสินใจด้านการออกแบบของหัวหน้าฝ่ายเทคนิค')
          ],
          [
            H('tech-lead', 'The Tech Lead validates design decisions while the Engineer implements.', 'Tech Lead xác nhận các quyết định thiết kế, còn Engineer triển khai.', '엔지니어가 구현하는 동안 기술 리더는 설계 결정이 타당한지 검증합니다.', 'หัวหน้าฝ่ายเทคนิคตรวจสอบความเหมาะสมของการตัดสินใจด้านการออกแบบระหว่างที่วิศวกรลงมือพัฒนา'),
            H('data-scientist', 'Engineers build production-grade versions of prototype analyses.', 'Engineer phát triển các bản phân tích mẫu thành phiên bản có thể dùng trong production.', '엔지니어는 분석 프로토타입을 프로덕션에서 사용할 수 있는 수준으로 개발합니다.', 'วิศวกรพัฒนาต้นแบบการวิเคราะห์ให้พร้อมใช้ในระบบจริง'),
            H('new-contributor', 'New Contributors move here after the onboarding milestones.', 'Sau khi hoàn thành các cột mốc onboarding, New Contributor chuyển sang hướng dẫn này.', '신규 기여자는 온보딩 마일스톤을 완료한 후 이 역할로 넘어옵니다.', 'ผู้ร่วมพัฒนารายใหม่จะเปลี่ยนมารับบทบาทนี้เมื่อผ่านหมุดหมายช่วงเริ่มงานแล้ว')
          ],
          ['first-rpi-verify', 'plan-run-phase-plan', 'implement-run-phase-implement', 'review-run-phase-review', 'skills-code-review', 'skills-git-workflow']
        ), ownsCheck('roles-engineer')]
      },

      /* UX Designer */
      {
        id: 'roles-ux-designer',
        optional: true,
        title: roleTitle('ux-designer', 'UX Designer'),
        summary: T(
          'A UX Designer runs Design Thinking from user research to tested prototypes: Stages 2, 3, 6 and 7.',
          'UX Designer áp dụng Design Thinking từ khâu nghiên cứu người dùng đến khi có prototype đã kiểm thử, ở các giai đoạn 2, 3, 6 và 7.',
          'UX 디자이너는 2, 3, 6, 7단계에서 사용자 조사부터 프로토타입 테스트까지 Design Thinking을 진행합니다.',
          'นักออกแบบ UX ดำเนินกระบวนการ Design Thinking ตั้งแต่ศึกษาผู้ใช้จนได้ต้นแบบที่ผ่านการทดสอบในขั้นตอนที่ 2, 3, 6 และ 7'
        ),
        verification: alpha(
          T(
            'The HVE pages disagree: the roles index lists Stages 2, 3, 6, 7 and 9, the HVE guide index lists 2, 3, 6 and 7, and the role page uses Design Thinking stages. This card shows 2, 3, 6 and 7.',
            'Các trang HVE không thống nhất: trang tổng hợp vai trò ghi các giai đoạn 2, 3, 6, 7 và 9, mục lục hướng dẫn HVE ghi 2, 3, 6 và 7, còn trang của vai trò này dùng các giai đoạn của Design Thinking. Thẻ này hiển thị 2, 3, 6 và 7.',
            'HVE 페이지마다 설명이 다릅니다. 역할 색인에는 2, 3, 6, 7, 9단계, HVE 가이드 색인에는 2, 3, 6, 7단계가 나와 있고 역할 페이지에서는 Design Thinking 단계를 사용합니다. 이 카드에는 2, 3, 6, 7단계를 표시합니다.',
            'หน้า HVE ระบุไม่ตรงกัน ดัชนีบทบาทระบุขั้นตอนที่ 2, 3, 6, 7 และ 9 ดัชนีคู่มือ HVE ระบุ 2, 3, 6 และ 7 ส่วนหน้าบทบาทใช้ขั้นตอนของ Design Thinking การ์ดนี้แสดงขั้นตอนที่ 2, 3, 6 และ 7'
          ),
          'urlRoleUxDesigner'
        ),
        blocks: [guide(
          'ux-designer', 'urlRoleUxDesigner',
          ifYou('run Design Thinking workshops, design user experiences, or test prototypes.', 'chạy workshop Design Thinking, thiết kế trải nghiệm người dùng hoặc test prototype.', 'Design Thinking 워크숍을 진행하거나 사용자 경험을 설계하거나 프로토타입을 테스트한다면 이 카드를 여세요.', 'เปิดการ์ดนี้หากคุณจัดเวิร์กช็อป Design Thinking ออกแบบประสบการณ์ผู้ใช้ หรือทดสอบต้นแบบ'),
          T(
            'A UX Designer moves from user research to tested concepts, then hands the validated result to engineering.',
            'UX Designer nghiên cứu người dùng, thử nghiệm các ý tưởng thiết kế rồi bàn giao kết quả đã kiểm chứng cho nhóm kỹ thuật.',
            'UX 디자이너는 사용자 조사부터 콘셉트 테스트까지 진행한 뒤 검증한 결과를 엔지니어링 팀에 인계합니다.',
            'นักออกแบบ UX เริ่มจากศึกษาผู้ใช้จนได้แนวคิดที่ผ่านการทดสอบ แล้วส่งต่อผลที่ตรวจสอบแล้วให้ทีมวิศวกรรม'
          ),
          [
            S(2, 'Scope and research with `{{skill:design-thinking}} mode=coach` (Methods 1 to 3), or frame user needs with `{{skill:ux-design}} mode=artifact op=frame-needs`.', 'Xác định phạm vi và nghiên cứu bằng `{{skill:design-thinking}} mode=coach` (Method 1 đến 3) hoặc làm rõ nhu cầu người dùng bằng `{{skill:ux-design}} mode=artifact op=frame-needs`.', '`{{skill:design-thinking}} mode=coach`로 범위를 정하고 조사하거나(방법 1~3), `{{skill:ux-design}} mode=artifact op=frame-needs`로 사용자 요구를 구체화하세요.', 'กำหนดขอบเขตและค้นคว้าด้วย `{{skill:design-thinking}} mode=coach` (วิธีที่ 1 ถึง 3) หรือวางกรอบความต้องการของผู้ใช้ด้วย `{{skill:ux-design}} mode=artifact op=frame-needs`'),
            S(3, 'Brainstorm and shape user concepts (Methods 4 and 5), or use `{{skill:ux-design}} mode=artifact op=sketch-structure` and `op=decide-inclusion`.', 'Brainstorm và định hình các user concept (Method 4 và 5), hoặc dùng `{{skill:ux-design}} mode=artifact op=sketch-structure` và `op=decide-inclusion`.', '아이디어를 모아 사용자를 위한 콘셉트를 구체화하거나(방법 4와 5), `{{skill:ux-design}} mode=artifact op=sketch-structure`와 `op=decide-inclusion`을 사용하세요.', 'ระดมความคิดและพัฒนาแนวคิดสำหรับผู้ใช้ (วิธีที่ 4 และ 5) หรือใช้ `{{skill:ux-design}} mode=artifact op=sketch-structure` และ `op=decide-inclusion`'),
            S(6, 'Build lo-fi prototypes (Method 6) with `{{skill:design-thinking}} mode=coach`.', 'Xây prototype lo-fi (Method 6) bằng `{{skill:design-thinking}} mode=coach`.', '`{{skill:design-thinking}} mode=coach`로 세부 묘사를 줄인 저충실도 프로토타입을 만드세요(방법 6).', 'สร้างต้นแบบแบบคร่าว ๆ (วิธีที่ 6) ด้วย `{{skill:design-thinking}} mode=coach`'),
            S(7, 'Test hi-fi prototypes with users (Methods 7 and 8), and pair it with `{{skill:accessibility}} mode=review` and `{{skill:ux-design}} mode=coach moment=critique`.', 'Test prototype hi-fi cùng người dùng (Method 7 và 8), đi kèm `{{skill:accessibility}} mode=review` và `{{skill:ux-design}} mode=coach moment=critique`.', '사용자와 함께 실제에 가까운 고충실도 프로토타입을 테스트하고(방법 7과 8), `{{skill:accessibility}} mode=review`와 `{{skill:ux-design}} mode=coach moment=critique`를 함께 사용하세요.', 'ทดสอบต้นแบบที่ใกล้เคียงของจริงกับผู้ใช้ (วิธีที่ 7 และ 8) ควบคู่กับ `{{skill:accessibility}} mode=review` และ `{{skill:ux-design}} mode=coach moment=critique`')
          ],
          ['design-thinking', 'ux-design', 'accessibility', 'rpi'],
          null,
          [
            T('Owns the user research and the design concepts that come from it.', 'Chịu trách nhiệm nghiên cứu người dùng và phát triển ý tưởng thiết kế từ kết quả nghiên cứu.', '사용자 조사와 이를 바탕으로 도출한 디자인 콘셉트를 책임집니다.', 'รับผิดชอบการศึกษาผู้ใช้และแนวคิดการออกแบบที่ได้จากการศึกษา'),
            T('Validates concepts by testing with real users.', 'Kiểm chứng ý tưởng bằng cách thử nghiệm với người dùng thực tế.', '실제 사용자와 테스트해 콘셉트를 검증합니다.', 'ตรวจสอบแนวคิดด้วยการทดสอบกับผู้ใช้จริง'),
            T('Checks accessibility and critiques the design before handoff.', 'Kiểm tra khả năng truy cập và phản biện thiết kế trước khi bàn giao.', '인계 전에 접근성을 확인하고 디자인을 비평합니다.', 'ตรวจสอบการเข้าถึงและวิจารณ์การออกแบบก่อนส่งต่องาน')
          ],
          [
            H('engineer', 'Validated concepts from Method 5 become requirements for engineering sprints.', 'Các ý tưởng đã kiểm chứng ở Method 5 trở thành yêu cầu cho các sprint của nhóm kỹ thuật.', '방법 5에서 검증한 콘셉트는 엔지니어링 스프린트의 요구 사항이 됩니다.', 'แนวคิดที่ผ่านการตรวจสอบจากวิธีที่ 5 จะกลายเป็นข้อกำหนดสำหรับสปรินต์ของทีมวิศวกรรม'),
            H('tpm', 'Scope conversations (Method 1) align with TPM stakeholder management.', 'Các cuộc trao đổi về phạm vi (Method 1) khớp với việc quản lý stakeholder của TPM.', '범위 논의(방법 1)는 TPM의 이해관계자 관리와 연계됩니다.', 'การหารือเรื่องขอบเขต (วิธีที่ 1) สอดคล้องกับการจัดการผู้มีส่วนได้ส่วนเสียของ TPM'),
            H('bpm', 'Research findings strengthen the business justification in the BRD.', 'Kết quả nghiên cứu củng cố phần luận chứng kinh doanh trong BRD.', '조사 결과는 BRD에 담긴 비즈니스 타당성의 근거를 뒷받침합니다.', 'ผลการค้นคว้าช่วยสนับสนุนเหตุผลทางธุรกิจใน BRD')
          ],
          ['skills-accessibility']
        )].concat(
          sample(
            '{{skill:ux-design}} mode=coach moment=critique Can a new learner distinguish a sourced answer from a missing one in Contoso Workshop Assistant? Critique the two states. Do not edit code.',
            '{{skill:ux-design}} mode=coach moment=critique Học viên mới có phân biệt được câu trả lời có nguồn và câu thiếu dữ kiện trong Contoso Workshop Assistant không? Phản biện hai trạng thái. Không sửa code.',
            '{{skill:ux-design}} mode=coach moment=critique Contoso Workshop Assistant에서 처음 배우는 사람이 출처가 있는 답변과 답변이 없는 경우를 구별할 수 있을까요? 두 상태를 비평해 주세요. 코드는 수정하지 마세요.',
            '{{skill:ux-design}} mode=coach moment=critique ผู้เรียนใหม่แยกได้ไหมว่าเมื่อใด Contoso Workshop Assistant มีคำตอบพร้อมแหล่งอ้างอิง และเมื่อใดไม่มีคำตอบ ช่วยวิจารณ์ทั้งสองสถานะ อย่าแก้ไขโค้ด'
          ),
          ownsCheck('roles-ux-designer')
        )
      },

      /* Tech Lead */
      {
        id: 'roles-tech-lead',
        optional: true,
        title: roleTitle('tech-lead', 'Tech Lead'),
        summary: T(
          'A Tech Lead shapes the design and the standards: Stages 2, 3, 6, 7 and 9.',
          'Tech Lead định hình thiết kế và các tiêu chuẩn: Stage 2, 3, 6, 7 và 9.',
          '기술 리더는 2, 3, 6, 7, 9단계에서 설계 방향과 표준을 정합니다.',
          'หัวหน้าฝ่ายเทคนิคกำหนดแนวทางการออกแบบและมาตรฐานในขั้นตอนที่ 2, 3, 6, 7 และ 9'
        ),
        verification: documented('Tech Lead', 'urlRoleTechLead'),
        blocks: [guide(
          'tech-lead', 'urlRoleTechLead',
          ifYou('design architecture, review code, set standards, or maintain team customizations.', 'thiết kế kiến trúc, review code, đặt ra tiêu chuẩn hoặc duy trì các customization của nhóm.', '아키텍처 설계, 코드 검토, 표준 수립 또는 팀의 사용자 지정 설정 관리를 맡는다면 이 카드를 여세요.', 'เปิดการ์ดนี้หากคุณออกแบบสถาปัตยกรรม ตรวจทานโค้ด กำหนดมาตรฐาน หรือดูแลการปรับแต่งของทีม'),
          T(
            'A Tech Lead shapes the design and the standards, and checks that the work follows them.',
            'Tech Lead định hình thiết kế và các tiêu chuẩn, rồi kiểm tra công việc có tuân theo chúng không.',
            '기술 리더는 설계 방향과 표준을 정하고 작업이 이를 따르는지 확인합니다.',
            'หัวหน้าฝ่ายเทคนิคกำหนดแนวทางการออกแบบและมาตรฐาน แล้วตรวจว่างานเป็นไปตามนั้นหรือไม่'
          ),
          [
            S(2, 'Explore design options with `{{skill:rpi}} phase=research`.', 'Khám phá các phương án thiết kế bằng `{{skill:rpi}} phase=research`.', '`{{skill:rpi}} phase=research`로 설계 대안을 탐색하세요.', 'สำรวจทางเลือกในการออกแบบด้วย `{{skill:rpi}} phase=research`'),
            S(3, 'Record decisions with `{{skill:architecture}} mode=adr` and draw the design with `mode=diagrams`.', 'Ghi lại các quyết định bằng `{{skill:architecture}} mode=adr` và vẽ thiết kế bằng `mode=diagrams`.', '`{{skill:architecture}} mode=adr`로 결정 사항을 기록하고 `mode=diagrams`로 설계도를 그리세요.', 'บันทึกการตัดสินใจด้วย `{{skill:architecture}} mode=adr` แล้ววาดแผนภาพการออกแบบด้วย `mode=diagrams`'),
            S(6, 'Guide engineers with the rules in `.github/instructions/` and `{{skill:hve-builder}}`.', 'Hướng dẫn engineer bằng các quy tắc trong `.github/instructions/` và `{{skill:hve-builder}}`.', '`.github/instructions/`의 규칙과 `{{skill:hve-builder}}`로 엔지니어에게 지침을 제공하세요.', 'ใช้กฎใน `.github/instructions/` และ `{{skill:hve-builder}}` เพื่อให้แนวทางแก่วิศวกร'),
            S(7, 'Review with `{{skill:code-review}}` and `{{skill:rpi}} phase=review`; `refine` is optional.', 'Review bằng `{{skill:code-review}}` và `{{skill:rpi}} phase=review`; `refine` là tùy chọn.', '`{{skill:code-review}}`와 `{{skill:rpi}} phase=review`로 검토하세요. `refine`은 선택 사항입니다.', 'ตรวจทานด้วย `{{skill:code-review}}` และ `{{skill:rpi}} phase=review` จะใช้ `refine` หรือไม่ก็ได้'),
            S(9, 'Keep customizations healthy with `{{skill:hve-builder}}` modes such as `review` and `improve`.', 'Dùng các chế độ như `review` và `improve` của `{{skill:hve-builder}}` để kiểm tra và cải thiện các tùy chỉnh.', '`{{skill:hve-builder}}`의 `review`, `improve` 등의 모드로 사용자 지정 설정을 점검하고 관리하세요.', 'ดูแลการปรับแต่งให้ทำงานได้ดีด้วยโหมดต่าง ๆ ของ `{{skill:hve-builder}}` เช่น `review` และ `improve`')
          ],
          ['architecture', 'code-review', 'rpi', 'hve-builder', 'documentation', 'git-workflow'],
          ['code-review'],
          [
            T('Owns architecture decisions and the written record of them.', 'Chịu trách nhiệm về các quyết định kiến trúc và ghi lại những quyết định đó bằng văn bản.', '아키텍처 관련 결정과 그 결정의 문서화를 책임집니다.', 'รับผิดชอบการตัดสินใจด้านสถาปัตยกรรมและการบันทึกไว้เป็นลายลักษณ์อักษร'),
            T('Sets the standards engineers follow, through instruction files and customizations.', 'Đặt ra các tiêu chuẩn để engineer tuân theo, qua các tệp instruction và customization.', '지침 파일과 사용자 지정 설정을 통해 엔지니어가 따라야 할 표준을 정합니다.', 'กำหนดมาตรฐานให้วิศวกรปฏิบัติตามผ่านไฟล์คำสั่งและการปรับแต่ง'),
            T('Reviews work against those standards before it merges.', 'Review công việc theo các tiêu chuẩn đó trước khi merge.', '병합 전에 작업이 해당 표준을 따르는지 검토합니다.', 'ตรวจทานงานตามมาตรฐานเหล่านั้นก่อนผสาน')
          ],
          [
            H('engineer', 'Architecture decisions feed implementation: the Tech Lead sets standards and reviews, the Engineer builds.', 'Các quyết định kiến trúc là cơ sở để triển khai. Tech Lead đặt ra tiêu chuẩn và review, còn Engineer trực tiếp triển khai.', '아키텍처 결정은 구현의 바탕이 됩니다. 기술 리더는 표준을 정하고 검토하며 엔지니어는 구현합니다.', 'การตัดสินใจด้านสถาปัตยกรรมเป็นแนวทางในการพัฒนา หัวหน้าฝ่ายเทคนิคกำหนดมาตรฐานและตรวจทาน ส่วนวิศวกรลงมือพัฒนา'),
            H('security-architect', 'Security models inform architecture decisions and the overall system design.', 'Các security model làm căn cứ cho quyết định kiến trúc và thiết kế tổng thể của hệ thống.', '보안 모델은 아키텍처 관련 결정과 시스템의 전반적인 설계에 참고가 됩니다.', 'แบบจำลองความปลอดภัยเป็นข้อมูลประกอบการตัดสินใจด้านสถาปัตยกรรมและการออกแบบระบบโดยรวม'),
            H('tpm', 'Architecture shapes product requirements and sprint planning.', 'Kiến trúc định hình yêu cầu sản phẩm và việc lập kế hoạch sprint.', '아키텍처는 제품 요구 사항과 스프린트 계획에 영향을 줍니다.', 'สถาปัตยกรรมมีผลต่อข้อกำหนดของผลิตภัณฑ์และการวางแผนสปรินต์')
          ],
          ['skills-code-review', 'review-run-phase-review', 'team-settings-rules']
        )].concat(
          sample(
            '{{skill:architecture}} mode=adr Record a decision: embed the five documents in app.js or load them separately. Explain the effect on opening index.html offline. Do not edit code.',
            '{{skill:architecture}} mode=adr Ghi quyết định: nhúng năm tài liệu vào app.js hay nạp riêng. Giải thích ảnh hưởng khi mở index.html ngoại tuyến. Không sửa code.',
            '{{skill:architecture}} mode=adr 문서 다섯 개를 app.js에 포함할지 별도로 불러올지 결정 사항을 기록해 주세요. 이 결정이 오프라인에서 index.html을 여는 데 어떤 영향을 미치는지 설명하세요. 코드는 수정하지 마세요.',
            '{{skill:architecture}} mode=adr บันทึกการตัดสินใจว่าจะฝังเอกสารทั้งห้าไว้ใน app.js หรือโหลดแยกต่างหาก อธิบายผลต่อการเปิด index.html แบบออฟไลน์ อย่าแก้ไขโค้ด'
          ),
          ownsCheck('roles-tech-lead')
        )
      },

      /* Security Architect */
      {
        id: 'roles-security-architect',
        optional: true,
        title: roleTitle('security-architect', 'Security Architect'),
        summary: T(
          'A Security Architect adds threat planning and security review: Stages 2, 3, 7 and 9.',
          'Security Architect bổ sung việc lập kế hoạch về mối đe dọa và review bảo mật: Stage 2, 3, 7 và 9.',
          '보안 아키텍트는 2, 3, 7, 9단계에서 위협 대응 계획 수립과 보안 검토를 추가합니다.',
          'สถาปนิกความปลอดภัยเพิ่มการวางแผนรับมือภัยคุกคามและการตรวจทานความปลอดภัยในขั้นตอนที่ 2, 3, 7 และ 9'
        ),
        verification: documented('Security Architect', 'urlRoleSecurityArchitect'),
        blocks: [guide(
          'security-architect', 'urlRoleSecurityArchitect',
          ifYou('assess security, create security models, review compliance, or investigate incidents.', 'đánh giá bảo mật, tạo security model, review việc tuân thủ hoặc điều tra sự cố.', '보안 평가, 보안 모델 작성, 규정 준수 검토 또는 인시던트 조사를 맡는다면 이 카드를 여세요.', 'เปิดการ์ดนี้หากคุณประเมินความปลอดภัย สร้างแบบจำลองความปลอดภัย ตรวจการปฏิบัติตามข้อกำหนด หรือสืบสวนเหตุการณ์'),
          T(
            'A Security Architect works at four stages. The HVE security skills are assistive tools only: they do not replace professional security tooling or qualified review.',
            'Security Architect tham gia bốn giai đoạn. Các skill bảo mật của HVE chỉ hỗ trợ, không thay thế công cụ bảo mật chuyên dụng hay việc review của người có chuyên môn.',
            '보안 아키텍트는 네 단계에서 일합니다. HVE 보안 스킬은 보조 도구일 뿐이며 전문 보안 도구나 자격을 갖춘 전문가의 검토를 대신하지 않습니다.',
            'สถาปนิกความปลอดภัยมีส่วนร่วมในสี่ขั้นตอน สกิลด้านความปลอดภัยของ HVE เป็นเพียงตัวช่วย ไม่อาจทดแทนเครื่องมือความปลอดภัยระดับมืออาชีพหรือการตรวจทานโดยผู้เชี่ยวชาญได้'
          ),
          [
            S(2, 'Research the threat landscape with `{{skill:rpi}} phase=research`.', 'Nghiên cứu bối cảnh mối đe dọa bằng `{{skill:rpi}} phase=research`.', '`{{skill:rpi}} phase=research`로 전반적인 위협 동향을 조사하세요.', 'ศึกษาภาพรวมภัยคุกคามด้วย `{{skill:rpi}} phase=research`'),
            S(3, 'Plan with `{{skill:security}} mode=planning` (STRIDE) and `{{skill:requirements}} mode=risk-register`; add `{{skill:supply-chain}}`, `{{skill:responsible-ai}}` or `{{skill:privacy}}` planning when it applies.', 'Lập kế hoạch bằng `{{skill:security}} mode=planning` (STRIDE) và `{{skill:requirements}} mode=risk-register`; thêm phần lập kế hoạch của `{{skill:supply-chain}}`, `{{skill:responsible-ai}}` hoặc `{{skill:privacy}}` khi phù hợp.', '`{{skill:security}} mode=planning`(STRIDE)과 `{{skill:requirements}} mode=risk-register`로 계획을 세우세요. 해당하는 경우 `{{skill:supply-chain}}`, `{{skill:responsible-ai}}` 또는 `{{skill:privacy}}`를 활용한 계획도 추가하세요.', 'วางแผนด้วย `{{skill:security}} mode=planning` (STRIDE) และ `{{skill:requirements}} mode=risk-register` หากเกี่ยวข้อง ให้เพิ่มการวางแผนด้วย `{{skill:supply-chain}}`, `{{skill:responsible-ai}}` หรือ `{{skill:privacy}}`'),
            S(7, 'Review with `{{skill:security}} mode=review`, `{{skill:supply-chain}} mode=vex` and `{{skill:code-review}} vectors=security`.', 'Review bằng `{{skill:security}} mode=review`, `{{skill:supply-chain}} mode=vex` và `{{skill:code-review}} vectors=security`.', '`{{skill:security}} mode=review`, `{{skill:supply-chain}} mode=vex`, `{{skill:code-review}} vectors=security`로 검토하세요.', 'ตรวจทานด้วย `{{skill:security}} mode=review`, `{{skill:supply-chain}} mode=vex` และ `{{skill:code-review}} vectors=security`'),
            S(9, 'Triage, find root causes and write postmortems with `{{skill:investigation}}`, and keep security models updated. Escalate a confirmed breach to human-led incident command.', 'Dùng `{{skill:investigation}}` để phân loại sự cố, tìm nguyên nhân gốc và viết postmortem, đồng thời cập nhật các security model. Khi đã xác nhận có xâm nhập, hãy chuyển vụ việc cho đội ứng phó sự cố do con người trực tiếp chỉ huy.', '`{{skill:investigation}}`으로 인시던트를 분류하고 근본 원인을 찾아 사후 분석 보고서를 작성하세요. 보안 모델을 최신 상태로 유지하세요. 침해가 확인되면 사람이 지휘하는 사고 대응 체계로 이관하세요.', 'ใช้ `{{skill:investigation}}` เพื่อคัดแยกเหตุการณ์ หาสาเหตุที่แท้จริง และเขียนรายงานหลังเหตุการณ์ ดูแลแบบจำลองความปลอดภัยให้เป็นปัจจุบัน เมื่อยืนยันว่ามีการละเมิด ให้ส่งต่อให้ทีมรับมือเหตุการณ์ที่มีคนเป็นผู้สั่งการ')
          ],
          ['security', 'supply-chain', 'responsible-ai', 'privacy', 'requirements', 'investigation', 'code-review', 'rpi'],
          null,
          [
            T('Owns threat models and security plans for the product.', 'Chịu trách nhiệm về các threat model và kế hoạch bảo mật của sản phẩm.', '제품의 위협 모델과 보안 계획을 책임집니다.', 'รับผิดชอบแบบจำลองภัยคุกคามและแผนความปลอดภัยของผลิตภัณฑ์'),
            T('Decides which security, privacy, supply-chain or responsible-AI risks need action.', 'Quyết định rủi ro nào về bảo mật, quyền riêng tư, chuỗi cung ứng hoặc responsible AI cần xử lý.', '보안, 개인정보 보호, 공급망 또는 책임 있는 AI 관련 위험 중 어떤 위험에 대응할지 결정합니다.', 'ตัดสินใจว่าความเสี่ยงด้านความปลอดภัย ความเป็นส่วนตัว ห่วงโซ่อุปทาน หรือ AI ที่รับผิดชอบข้อใดต้องจัดการ'),
            T('Reviews code and dependencies for drift from the security plan.', 'Review code và các dependency để phát hiện sai lệch so với kế hoạch bảo mật.', '코드와 종속성이 보안 계획에서 벗어나지 않았는지 검토합니다.', 'ตรวจทานโค้ดและส่วนที่โค้ดพึ่งพาว่าเบี่ยงเบนจากแผนความปลอดภัยหรือไม่'),
            T('Keeps the security models current as the system evolves.', 'Giữ các security model luôn cập nhật khi hệ thống phát triển.', '시스템이 발전함에 따라 보안 모델을 최신 상태로 유지합니다.', 'ปรับแบบจำลองความปลอดภัยให้ทันกับการเปลี่ยนแปลงของระบบ')
          ],
          [
            H('tpm', 'Security requirements go into the BRD and PRD, and security models inform compliance gates.', 'Ghi yêu cầu bảo mật vào BRD và PRD. Dùng security model làm căn cứ xác định các điểm kiểm tra tuân thủ.', '보안 요구 사항은 BRD와 PRD에 포함되며 보안 모델은 규정 준수 심사 기준을 정하는 데 활용됩니다.', 'ข้อกำหนดด้านความปลอดภัยจะรวมอยู่ใน BRD และ PRD ส่วนแบบจำลองความปลอดภัยใช้ประกอบการกำหนดจุดตรวจการปฏิบัติตามข้อกำหนด'),
            H('tech-lead', 'Security models shape architecture choices and the overall system design.', 'Security model định hình các lựa chọn kiến trúc và thiết kế tổng thể của hệ thống.', '보안 모델은 아키텍처 선택과 시스템의 전반적인 설계에 영향을 줍니다.', 'แบบจำลองความปลอดภัยมีผลต่อการเลือกสถาปัตยกรรมและการออกแบบระบบโดยรวม'),
            H('sre-operations', 'Operational security, incident response and monitoring link security planning to production.', 'Bảo mật vận hành, ứng phó sự cố và giám sát nối kế hoạch bảo mật với môi trường production.', '운영 보안, 인시던트 대응, 모니터링은 보안 계획과 프로덕션 환경을 연결합니다.', 'ความปลอดภัยในการปฏิบัติงาน การรับมือเหตุการณ์ และการเฝ้าติดตามเชื่อมแผนความปลอดภัยเข้ากับระบบจริง')
          ],
          ['skills-security', 'skills-code-review']
        ), ownsCheck('roles-security-architect')]
      },

      /* Data Scientist */
      {
        id: 'roles-data-scientist',
        optional: true,
        title: roleTitle('data-scientist', 'Data Scientist'),
        summary: T(
          'A Data Scientist goes from data sources to analyses and tested pipelines: Stages 2, 3, 6, 7 and 8.',
          'Data Scientist đi từ nguồn dữ liệu đến các phân tích và pipeline đã được test: Stage 2, 3, 6, 7 và 8.',
          '데이터 과학자는 2, 3, 6, 7, 8단계에서 데이터 원본 조사부터 분석과 파이프라인 테스트까지 진행합니다.',
          'นักวิทยาศาสตร์ข้อมูลทำงานตั้งแต่ศึกษาแหล่งข้อมูลไปจนถึงการวิเคราะห์และสร้างไปป์ไลน์ที่ผ่านการทดสอบในขั้นตอนที่ 2, 3, 6, 7 และ 8'
        ),
        verification: documented('Data Scientist', 'urlRoleDataScientist'),
        blocks: [guide(
          'data-scientist', 'urlRoleDataScientist',
          ifYou('analyze data, build notebooks or models, or create dashboards.', 'phân tích dữ liệu, xây notebook hoặc mô hình, hay tạo dashboard.', '데이터를 분석하거나 노트북, 모델, 대시보드를 만든다면 이 카드를 여세요.', 'เปิดการ์ดนี้หากคุณวิเคราะห์ข้อมูล สร้างสมุดบันทึกหรือแบบจำลอง หรือทำแดชบอร์ด'),
          T(
            'A Data Scientist moves from data sources to cataloged specifications, analyses and tested pipelines, and builds an evaluation dataset when an AI system is involved.',
            'Data Scientist nghiên cứu nguồn dữ liệu, lập danh mục các đặc tả, thực hiện phân tích và xây dựng các pipeline đã qua kiểm thử. Nếu hệ thống có dùng AI, Data Scientist còn xây dựng bộ dữ liệu đánh giá.',
            '데이터 과학자는 데이터 원본을 조사하고 명세를 카탈로그에 등록한 후 분석을 수행하고 파이프라인을 구축해 테스트합니다. AI 시스템이 관련된 경우 평가용 데이터 세트도 만듭니다.',
            'นักวิทยาศาสตร์ข้อมูลเริ่มจากแหล่งข้อมูล จัดทำข้อกำหนดลงในแค็ตตาล็อก วิเคราะห์ และสร้างไปป์ไลน์ที่ผ่านการทดสอบ หากมีระบบ AI เกี่ยวข้องก็จะสร้างชุดข้อมูลสำหรับประเมินผลด้วย'
          ),
          [
            S(2, 'Research the data sources with `{{skill:rpi}} phase=research`.', 'Nghiên cứu các nguồn dữ liệu bằng `{{skill:rpi}} phase=research`.', '`{{skill:rpi}} phase=research`로 데이터 원본을 조사하세요.', 'ศึกษาแหล่งข้อมูลด้วย `{{skill:rpi}} phase=research`'),
            S(3, 'Catalog data with `{{skill:data-engineering}} mode=catalog` and check feasibility with `{{skill:data-science}} mode=feasibility`.', 'Lập danh mục dữ liệu bằng `{{skill:data-engineering}} mode=catalog` và kiểm tra tính khả thi bằng `{{skill:data-science}} mode=feasibility`.', '`{{skill:data-engineering}} mode=catalog`로 데이터 카탈로그를 만들고 `{{skill:data-science}} mode=feasibility`로 실현 가능성을 확인하세요.', 'จัดทำแค็ตตาล็อกข้อมูลด้วย `{{skill:data-engineering}} mode=catalog` แล้วตรวจสอบความเป็นไปได้ด้วย `{{skill:data-science}} mode=feasibility`'),
            S(6, 'Build with `{{skill:data-science}} mode=analysis` or `mode=ml`, and `{{skill:data-engineering}} mode=dataops`.', 'Xây dựng bằng `{{skill:data-science}} mode=analysis` hoặc `mode=ml`, và `{{skill:data-engineering}} mode=dataops`.', '`{{skill:data-science}} mode=analysis` 또는 `mode=ml`과 함께 `{{skill:data-engineering}} mode=dataops`를 사용해 구축하세요.', 'พัฒนาด้วย `{{skill:data-science}} mode=analysis` หรือ `mode=ml` ร่วมกับ `{{skill:data-engineering}} mode=dataops`'),
            S(7, 'Validate with `{{skill:data-engineering}} mode=testing` and `mode=observability`, and evaluate AI behavior with `{{skill:ai-evaluation}}`.', 'Kiểm chứng bằng `{{skill:data-engineering}} mode=testing` và `mode=observability`, đồng thời đánh giá hành vi AI bằng `{{skill:ai-evaluation}}`.', '`{{skill:data-engineering}} mode=testing`과 `mode=observability`로 검증하고 `{{skill:ai-evaluation}}`으로 AI의 동작을 평가하세요.', 'ตรวจสอบความถูกต้องด้วย `{{skill:data-engineering}} mode=testing` และ `mode=observability` แล้วประเมินพฤติกรรมของ AI ด้วย `{{skill:ai-evaluation}}`'),
            S(8, 'Commit with `{{skill:git-workflow}}` and write up the work with `{{skill:documentation}}`.', 'Commit bằng `{{skill:git-workflow}}` và viết tài liệu cho công việc bằng `{{skill:documentation}}`.', '`{{skill:git-workflow}}`로 커밋하고 `{{skill:documentation}}`으로 작업 내용을 문서화하세요.', 'คอมมิตด้วย `{{skill:git-workflow}}` แล้วจัดทำเอกสารบันทึกงานด้วย `{{skill:documentation}}`')
          ],
          ['data-science', 'data-engineering', 'ai-evaluation', 'rpi', 'git-workflow', 'documentation'],
          null,
          [
            T('Researches the data sources and owns the specifications and analyses built on them.', 'Nghiên cứu nguồn dữ liệu và chịu trách nhiệm về các đặc tả cũng như kết quả phân tích dựa trên những nguồn đó.', '데이터 원본을 조사하고 이를 바탕으로 작성한 명세와 분석을 책임집니다.', 'ศึกษาแหล่งข้อมูลและรับผิดชอบข้อกำหนดกับการวิเคราะห์ที่อิงจากข้อมูลเหล่านั้น'),
            T('Decides whether the data supports a feature before building it.', 'Quyết định dữ liệu có đủ hỗ trợ một tính năng hay không trước khi xây dựng.', '기능을 만들기 전에 해당 기능을 뒷받침할 데이터가 있는지 판단합니다.', 'พิจารณาว่าข้อมูลรองรับฟีเจอร์นั้นหรือไม่ก่อนลงมือพัฒนา'),
            T('Checks data quality and model results through testing and evaluation.', 'Kiểm tra chất lượng dữ liệu và kết quả mô hình qua test và evaluation.', '테스트와 평가를 통해 데이터 품질과 모델 결과를 확인합니다.', 'ตรวจสอบคุณภาพข้อมูลและผลลัพธ์ของแบบจำลองผ่านการทดสอบและประเมินผล'),
            T('Packages notebooks, dashboards and documentation for stakeholders.', 'Đóng gói notebook, dashboard và tài liệu cho các stakeholder.', '노트북, 대시보드, 문서를 정리해 이해관계자에게 제공합니다.', 'จัดชุดสมุดบันทึก แดชบอร์ด และเอกสารให้ผู้มีส่วนได้ส่วนเสีย')
          ],
          [
            H('engineer', 'Engineers build production-grade versions of prototype analyses.', 'Engineer phát triển các bản phân tích mẫu thành phiên bản có thể dùng trong production.', '엔지니어는 분석 프로토타입을 프로덕션에서 사용할 수 있는 수준으로 개발합니다.', 'วิศวกรพัฒนาต้นแบบการวิเคราะห์ให้พร้อมใช้ในระบบจริง'),
            H('tpm', 'Data requirements feed product specifications, and analytics capabilities shape feature definitions.', 'Đặc tả sản phẩm cần phản ánh yêu cầu về dữ liệu. Khả năng phân tích dữ liệu cũng ảnh hưởng đến cách xác định tính năng.', '데이터 요구 사항은 제품 명세에 반영되며 분석 역량은 기능을 정의하는 데 영향을 줍니다.', 'ข้อกำหนดด้านข้อมูลนำไปใช้ในข้อกำหนดผลิตภัณฑ์ ส่วนความสามารถในการวิเคราะห์มีผลต่อการกำหนดฟีเจอร์')
          ],
          []
        ), ownsCheck('roles-data-scientist')]
      },

      /* SRE / Operations */
      {
        id: 'roles-sre-operations',
        optional: true,
        title: roleTitle('sre-operations', 'SRE / Operations'),
        summary: T(
          'SRE / Operations sets up environments, ships infrastructure changes and handles incidents: Stages 1, 3, 6, 8 and 9.',
          'SRE / Operations thiết lập môi trường, chuyển giao thay đổi hạ tầng và xử lý sự cố: Stage 1, 3, 6, 8 và 9.',
          'SRE / 운영 담당자는 1, 3, 6, 8, 9단계에서 환경을 설정하고 인프라 변경 사항을 배포하며 인시던트에 대응합니다.',
          'SRE / ฝ่ายปฏิบัติการจัดเตรียมสภาพแวดล้อม นำการเปลี่ยนแปลงโครงสร้างพื้นฐานขึ้นใช้งาน และรับมือเหตุการณ์ในขั้นตอนที่ 1, 3, 6, 8 และ 9'
        ),
        verification: documented('SRE / Operations', 'urlRoleSreOperations'),
        blocks: [guide(
          'sre-operations', 'urlRoleSreOperations',
          ifYou('manage infrastructure, handle incidents, or deploy changes.', 'quản lý hạ tầng, xử lý sự cố hoặc triển khai thay đổi.', '인프라를 관리하거나 인시던트에 대응하거나 변경 사항을 배포한다면 이 카드를 여세요.', 'เปิดการ์ดนี้หากคุณจัดการโครงสร้างพื้นฐาน รับมือเหตุการณ์ หรือนำการเปลี่ยนแปลงขึ้นใช้งาน'),
          T(
            'An SRE works from environment setup to operations. The security and investigation skills are assistive tools only.',
            'SRE làm việc từ khâu thiết lập môi trường đến vận hành. Các skill bảo mật và điều tra chỉ là công cụ hỗ trợ.',
            'SRE는 환경 설정부터 운영까지 담당합니다. 보안 및 조사 스킬은 보조 도구일 뿐입니다.',
            'SRE ดูแลตั้งแต่การตั้งค่าสภาพแวดล้อมไปจนถึงการปฏิบัติงานจริง สกิลด้านความปลอดภัยและการสืบสวนมีไว้ช่วยเท่านั้น'
          ),
          [
            S(1, 'Set up the environment and the infrastructure-as-code structure.', 'Thiết lập môi trường và cấu trúc infrastructure as code.', '환경을 설정하고 코드형 인프라의 구조를 마련하세요.', 'จัดเตรียมสภาพแวดล้อมและวางโครงสร้างสำหรับการจัดการโครงสร้างพื้นฐานด้วยโค้ด'),
            S(3, 'Plan SLOs and telemetry with `{{skill:architecture}} mode=slo` and `mode=telemetry`, and security with `{{skill:security}} mode=planning` and `{{skill:supply-chain}}`.', 'Lập kế hoạch SLO và telemetry bằng `{{skill:architecture}} mode=slo` và `mode=telemetry`, còn bảo mật bằng `{{skill:security}} mode=planning` và `{{skill:supply-chain}}`.', '`{{skill:architecture}} mode=slo`와 `mode=telemetry`로 SLO 및 원격 분석을 계획하고 `{{skill:security}} mode=planning`과 `{{skill:supply-chain}}`으로 보안을 계획하세요.', 'วางแผน SLO และการเก็บข้อมูลทางไกลด้วย `{{skill:architecture}} mode=slo` และ `mode=telemetry` แล้ววางแผนความปลอดภัยด้วย `{{skill:security}} mode=planning` และ `{{skill:supply-chain}}`'),
            S(6, 'Write infrastructure as code with `{{skill:rpi}} phase=implement` or `phase=full`.', 'Viết infrastructure as code bằng `{{skill:rpi}} phase=implement` hoặc `phase=full`.', '`{{skill:rpi}} phase=implement` 또는 `phase=full`로 인프라를 코드로 작성하세요.', 'เขียนโครงสร้างพื้นฐานเป็นโค้ดด้วย `{{skill:rpi}} phase=implement` หรือ `phase=full`'),
            S(8, 'Commit and open pull requests with `{{skill:git-workflow}} mode=commit` and `mode=pr-github`, and review infrastructure changes with `{{skill:code-review}}`.', 'Commit và mở pull request bằng `{{skill:git-workflow}} mode=commit` và `mode=pr-github`, rồi review các thay đổi hạ tầng bằng `{{skill:code-review}}`.', '`{{skill:git-workflow}} mode=commit`과 `mode=pr-github`로 커밋하고 pull request를 여세요. `{{skill:code-review}}`로 인프라 변경 사항을 검토하세요.', 'คอมมิตและเปิด pull request ด้วย `{{skill:git-workflow}} mode=commit` และ `mode=pr-github` แล้วตรวจทานการเปลี่ยนแปลงโครงสร้างพื้นฐานด้วย `{{skill:code-review}}`'),
            S(9, 'Investigate incidents with `{{skill:investigation}}`. Escalate a confirmed security breach to human-led incident command.', 'Điều tra sự cố bằng `{{skill:investigation}}`. Khi đã xác nhận có xâm nhập, hãy chuyển vụ việc cho đội ứng phó sự cố do con người trực tiếp chỉ huy.', '`{{skill:investigation}}`으로 인시던트를 조사하세요. 보안 침해가 확인되면 사람이 지휘하는 사고 대응 체계로 이관하세요.', 'สืบสวนเหตุการณ์ด้วย `{{skill:investigation}}` เมื่อยืนยันว่ามีการละเมิดความปลอดภัย ให้ส่งต่อให้ทีมรับมือเหตุการณ์ที่มีคนเป็นผู้สั่งการ')
          ],
          ['investigation', 'rpi', 'code-review', 'security', 'supply-chain', 'architecture', 'git-workflow'],
          ['code-review'],
          [
            T('Owns environments, infrastructure as code and the deployment pipelines.', 'Chịu trách nhiệm về các môi trường, infrastructure as code và pipeline triển khai.', '환경, 코드형 인프라, 배포 파이프라인을 책임집니다.', 'รับผิดชอบสภาพแวดล้อม โครงสร้างพื้นฐานในรูปแบบโค้ด และไปป์ไลน์การปรับใช้งาน'),
            T('Sets the SLO and telemetry plans that show whether production is healthy.', 'Lập kế hoạch về SLO và telemetry để theo dõi xem hệ thống production có hoạt động bình thường không.', '프로덕션 환경이 정상인지 파악할 수 있도록 SLO와 원격 분석 계획을 세웁니다.', 'กำหนดแผน SLO และการเก็บข้อมูล telemetry เพื่อติดตามว่าระบบที่ใช้งานจริงทำงานเป็นปกติหรือไม่'),
            T('Runs incident triage and root cause analysis, and hands confirmed security breaches to human-led incident command.', 'Phân loại sự cố và phân tích nguyên nhân gốc. Chuyển các vụ xâm nhập đã xác nhận cho đội ứng phó sự cố do con người trực tiếp chỉ huy.', '인시던트를 분류하고 근본 원인을 분석하며 확인된 보안 침해는 사람이 지휘하는 사고 대응 체계로 이관합니다.', 'คัดแยกเหตุการณ์ วิเคราะห์สาเหตุที่แท้จริง และส่งต่อเหตุละเมิดความปลอดภัยที่ยืนยันแล้วให้ทีมรับมือเหตุการณ์ที่มีคนเป็นผู้สั่งการ')
          ],
          [
            H('security-architect', 'Security models inform operational controls, and operational security connects back to security planning.', 'Security model là cơ sở để chọn biện pháp kiểm soát khi vận hành. Ngược lại, công tác bảo mật trong vận hành giúp điều chỉnh kế hoạch bảo mật.', '보안 모델은 운영 통제 수단을 정하는 데 쓰이며 운영 보안은 다시 보안 계획에 반영됩니다.', 'แบบจำลองความปลอดภัยใช้ประกอบการกำหนดมาตรการควบคุมการปฏิบัติงาน และความปลอดภัยในการปฏิบัติงานก็สะท้อนกลับไปสู่การวางแผนความปลอดภัย'),
            H('engineer', 'Deployment pipelines serve both roles, so reliability needs both kinds of work.', 'Engineer và SRE cùng dùng pipeline triển khai, nên cả hai phải phối hợp để bảo đảm độ tin cậy.', '엔지니어와 SRE가 배포 파이프라인을 함께 사용하므로 안정적인 운영을 위해 두 역할이 협력해야 합니다.', 'วิศวกรและ SRE ใช้ไปป์ไลน์การปรับใช้ร่วมกัน ทั้งสองฝ่ายจึงต้องร่วมมือกันเพื่อให้ระบบทำงานได้อย่างน่าเชื่อถือ'),
            H('tech-lead', 'Infrastructure architecture decisions shape operations, and IaC standards keep environments consistent.', 'Quyết định kiến trúc hạ tầng định hình việc vận hành, còn chuẩn IaC giữ các môi trường nhất quán.', '인프라 아키텍처에 관한 결정은 운영에 영향을 주며 IaC 표준은 환경 간 일관성을 유지해 줍니다.', 'การตัดสินใจด้านสถาปัตยกรรมโครงสร้างพื้นฐานมีผลต่อการปฏิบัติงาน และมาตรฐาน IaC ช่วยให้สภาพแวดล้อมต่าง ๆ สอดคล้องกัน')
          ],
          ['skills-code-review', 'skills-git-workflow', 'skills-more-skills']
        ), ownsCheck('roles-sre-operations')]
      },

      /* New Contributor */
      {
        id: 'roles-new-contributor',
        optional: true,
        title: roleTitle('new-contributor', 'New Contributor'),
        summary: T(
          'A New Contributor grows through four milestones: Stages 1, 2, 6 and 7.',
          'New Contributor tiến bộ qua bốn cột mốc ở các giai đoạn 1, 2, 6 và 7.',
          '신규 기여자는 1, 2, 6, 7단계에서 네 가지 마일스톤을 거쳐 성장합니다.',
          'ผู้ร่วมพัฒนารายใหม่พัฒนาทักษะผ่านสี่หมุดหมายในขั้นตอนที่ 1, 2, 6 และ 7'
        ),
        verification: documented('New Contributor', 'urlRoleNewContributor'),
        blocks: [guide(
          'new-contributor', 'urlRoleNewContributor',
          ifYou('are getting started with contributing to a project and want a guided path to independent work.', 'mới tham gia dự án và muốn được hướng dẫn từng bước để có thể tự làm việc.', '프로젝트에 처음 기여하면서 독립적으로 일할 수 있을 때까지 단계별 안내를 받고 싶다면 이 카드를 여세요.', 'เปิดการ์ดนี้หากคุณเพิ่งเริ่มมีส่วนร่วมในโครงการและต้องการคำแนะนำทีละขั้นจนทำงานได้ด้วยตนเอง'),
          T(
            'A New Contributor grows through four milestones: setup and exploration, guided workflow, independent workflow and autonomous engineering.',
            'New Contributor trải qua bốn cột mốc: thiết lập và tìm hiểu dự án, làm theo workflow có hướng dẫn, tự thực hiện workflow rồi chủ động đảm nhận công việc kỹ thuật.',
            '신규 기여자는 네 가지 마일스톤을 거칩니다. 먼저 환경을 설정하고 프로젝트를 살펴본 뒤, 안내에 따라 워크플로를 진행합니다. 다음으로 혼자서 워크플로를 실행하고, 마지막에는 엔지니어링 업무 전반을 스스로 맡습니다.',
            'ผู้ร่วมพัฒนารายใหม่จะผ่านหมุดหมายสี่ประการ เริ่มจากตั้งค่าและสำรวจโครงการ ทำตามเวิร์กโฟลว์ที่มีคำแนะนำ ใช้เวิร์กโฟลว์ด้วยตนเอง แล้วจึงรับผิดชอบงานวิศวกรรมได้อย่างอิสระ'
          ),
          [
            S(1, 'Install HVE and complete the first interaction.', 'Cài HVE và hoàn thành lần tương tác đầu tiên.', 'HVE를 설치하고 첫 상호 작용을 완료하세요.', 'ติดตั้ง HVE แล้วทำขั้นตอนการโต้ตอบครั้งแรกให้เสร็จ'),
            S(2, 'Research with `{{skill:rpi}} phase=research` when local files cannot answer a question.', 'Nghiên cứu bằng `{{skill:rpi}} phase=research` khi các tệp cục bộ không trả lời được một câu hỏi.', '로컬 파일에서 질문의 답을 찾을 수 없으면 `{{skill:rpi}} phase=research`로 조사하세요.', 'หากไฟล์ในเครื่องตอบคำถามไม่ได้ ให้ค้นคว้าด้วย `{{skill:rpi}} phase=research`'),
            S(6, 'Plan with `{{skill:rpi}} phase=plan`, then implement with `phase=implement`. `phase=full` and the optional RPI Workflow canvas come in Milestone 3.', 'Lập kế hoạch bằng `{{skill:rpi}} phase=plan`, rồi triển khai bằng `phase=implement`. `phase=full` và canvas RPI Workflow tùy chọn xuất hiện ở Milestone 3.', '`{{skill:rpi}} phase=plan`으로 계획을 세운 뒤 `phase=implement`로 구현하세요. `phase=full`과 선택 사항인 RPI Workflow 캔버스는 마일스톤 3에서 다룹니다.', 'วางแผนด้วย `{{skill:rpi}} phase=plan` แล้วลงมือพัฒนาด้วย `phase=implement` ส่วน `phase=full` และแคนวาส RPI Workflow ที่เลือกใช้ได้จะอยู่ในหมุดหมายที่ 3'),
            S(7, 'Review with `{{skill:rpi}} phase=review` or `{{skill:code-review}}` before committing.', 'Review bằng `{{skill:rpi}} phase=review` hoặc `{{skill:code-review}}` trước khi commit.', '커밋하기 전에 `{{skill:rpi}} phase=review` 또는 `{{skill:code-review}}`로 검토하세요.', 'ตรวจทานด้วย `{{skill:rpi}} phase=review` หรือ `{{skill:code-review}}` ก่อนคอมมิต')
          ],
          ['rpi', 'code-review', 'git-workflow'],
          ['rpi-workflow'],
          [
            T('Works through the four milestones in order.', 'Lần lượt hoàn thành cả bốn cột mốc.', '네 가지 마일스톤을 순서대로 진행합니다.', 'ผ่านหมุดหมายทั้งสี่ไปตามลำดับ'),
            T('Starts small: research is optional, and planning comes before implementing.', 'Bắt đầu với một việc nhỏ. Bạn có thể bỏ qua phần nghiên cứu, nhưng hãy luôn lập kế hoạch trước khi triển khai.', '작은 일부터 시작합니다. 조사는 선택 사항이며 구현에 앞서 계획을 세웁니다.', 'เริ่มจากงานเล็ก ๆ จะค้นคว้าหรือไม่ก็ได้ แต่ต้องวางแผนก่อนลงมือพัฒนา'),
            T('Reads each plan and result before accepting it.', 'Đọc từng kế hoạch và kết quả trước khi chấp nhận.', '각 계획과 결과를 수락하기 전에 읽어 봅니다.', 'อ่านแผนและผลลัพธ์แต่ละรายการก่อนยอมรับ')
          ],
          [
            H('engineer', 'After the milestones, move to the Engineer guide for day-to-day engineering workflows.', 'Khi đã hoàn thành các cột mốc, hãy chuyển sang hướng dẫn Engineer để áp dụng workflow vào công việc kỹ thuật hằng ngày.', '마일스톤을 모두 완료하면 엔지니어 가이드로 넘어가 일상적인 엔지니어링 워크플로를 살펴보세요.', 'เมื่อผ่านทุกหมุดหมายแล้ว ให้ไปที่คู่มือวิศวกรเพื่อดูเวิร์กโฟลว์สำหรับงานวิศวกรรมประจำวัน')
          ],
          ['start-what-is-hve', 'first-rpi-verify', 'plan-run-phase-plan']
        )].concat(
          sample(
            '{{skill:rpi}} phase=walkthrough Walk me through app.js in Contoso Workshop Assistant, part by part. Do not change any files.',
            '{{skill:rpi}} phase=walkthrough Giải thích cho tôi từng phần của app.js trong Contoso Workshop Assistant. Không thay đổi tệp nào.',
            '{{skill:rpi}} phase=walkthrough Contoso Workshop Assistant의 app.js를 한 부분씩 차례로 설명해 주세요. 파일은 하나도 변경하지 마세요.',
            '{{skill:rpi}} phase=walkthrough ช่วยอธิบาย app.js ใน Contoso Workshop Assistant ให้ฉันฟังทีละส่วน อย่าเปลี่ยนแปลงไฟล์ใด ๆ'
          ),
          ownsCheck('roles-new-contributor')
        )
      },

      /* Utility */
      {
        id: 'roles-utility',
        optional: true,
        title: T('Optional: Utility reference page', 'Tùy chọn: trang tham khảo Utility', '선택 사항: ' + roleName('utility').ko + ' 참조 페이지', 'ไม่บังคับ: หน้าอ้างอิง' + roleName('utility').th),
        summary: T(
          'Utility is not a role. It is a reference page for helpers that every role can use.',
          'Utility không phải là vai trò. Đó là trang tham khảo về các công cụ mà mọi vai trò đều có thể dùng.',
          'Utility는 역할이 아닙니다. 모든 역할이 사용할 수 있는 도우미를 소개하는 참조 페이지입니다.',
          'Utility ไม่ใช่บทบาท แต่เป็นหน้าอ้างอิงสำหรับเครื่องมือช่วยงานที่ทุกบทบาทใช้ได้'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The Utility page says it serves work that spans several roles or stages, and both indexes list all stages for it. This site treats it as a reference page, not a role, and shows no stages.',
            'Theo trang Utility, các tiện ích này hỗ trợ công việc của nhiều vai trò ở nhiều giai đoạn. Cả hai trang tổng hợp đều liệt kê đủ các giai đoạn cho Utility. Vì đây là trang tham khảo chứ không phải một vai trò, hướng dẫn này không hiển thị giai đoạn nào cho Utility.',
            'Utility 페이지에는 여러 역할이나 단계에 걸친 작업을 지원한다고 나와 있고, 두 색인 모두 전체 단계를 나열합니다. 이 사이트에서는 Utility를 역할이 아닌 참조 페이지로 취급하므로 단계를 표시하지 않습니다.',
            'หน้า Utility ระบุว่าใช้กับงานที่ครอบคลุมหลายบทบาทหรือหลายขั้นตอน และดัชนีทั้งสองระบุว่าใช้ได้ทุกขั้นตอน เว็บไซต์นี้ถือว่า Utility เป็นหน้าอ้างอิง ไม่ใช่บทบาท จึงไม่แสดงขั้นตอน'
          ),
          source: 'urlRoleUtility',
          verified: VERIFIED
        },
        blocks: [
          guide(
            'utility', 'urlRoleUtility',
            T(
              'Open this page if you want cross-cutting utilities such as workflow state, documentation, media, git, installation and customizations. It is a reference page, not a role.',
              'Mở trang này nếu bạn cần các tiện ích chung để xem trạng thái workflow, làm tài liệu, xử lý media, dùng Git, cài đặt hoặc tùy chỉnh. Đây là trang tham khảo, không phải một vai trò.',
              '워크플로 상태, 문서, 미디어, git, 설치, 사용자 지정 등 여러 역할에서 함께 사용하는 유틸리티가 필요하다면 이 페이지를 여세요. 역할이 아니라 참조 페이지입니다.',
              'เปิดหน้านี้หากต้องการเครื่องมือที่ใช้ได้หลายบทบาท เช่น สถานะเวิร์กโฟลว์ เอกสาร สื่อ git การติดตั้ง และการปรับแต่ง หน้านี้เป็นหน้าอ้างอิง ไม่ใช่บทบาท'
            ),
            T(
              'The page groups helpers by use. Read it next to your own role card.',
              'Các tiện ích được nhóm theo mục đích sử dụng. Hãy đọc trang này cùng với thẻ vai trò của bạn.',
              '이 페이지에는 도구가 용도별로 정리되어 있습니다. 자신의 역할 카드와 함께 참고하세요.',
              'หน้านี้จัดกลุ่มเครื่องมือช่วยงานตามการใช้งาน ให้อ่านควบคู่กับการ์ดบทบาทของคุณ'
            ),
            [], [], null, [], [], []
          ),
          {
            type: 'check',
            id: 'roles-utility-owns',
            kind: 'verify',
            label: T('I know Utility is not a role and what it is for.', 'Tôi biết Utility không phải là vai trò và nó dùng để làm gì.', 'Utility가 역할이 아니라는 점과 그 용도를 압니다.', 'ฉันรู้ว่า Utility ไม่ใช่บทบาทและรู้ว่าใช้ทำอะไร')
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
