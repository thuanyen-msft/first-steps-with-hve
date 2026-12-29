/* M12: an optional set of role guides. Ten cards (nine roles and the Utility reference page) read from the HVE role guides; the facts live in HVE.refs.roles. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var T = function (en, vi) { return { en: en, vi: vi }; };
  var VERIFIED = '2026-12-29';

  /* Small builders keep the ten steps short; every step has the same shape. */
  var S = function (n, en, vi) { return { n: n, text: T(en, vi) }; };
  var H = function (who, en, vi) { return { with: who, text: T(en, vi) }; };
  var link = function (id, label) { var s = '[' + label + '](#roles-' + id + ')'; return T(s, s); };
  var row = function (en, vi, id, label) { return [T(en, vi), link(id, label)]; };
  var ifYou = function (en, vi) { return T('Open this card if you ' + en, 'Mở thẻ này nếu bạn ' + vi); };

  var promptLabel = T('Sample prompt (Contoso Workshop Assistant)', 'Prompt mẫu (Contoso Workshop Assistant)');
  var promptIntro = T(
    'Try this only if you built Contoso Workshop Assistant in the earlier modules. It asks for a written result and no code change. Read what Copilot wants to write before you allow it.',
    'Chỉ thử prompt này nếu bạn đã xây Contoso Workshop Assistant ở các module trước. Nó yêu cầu một kết quả bằng văn bản và không thay đổi code. Hãy đọc những gì Copilot muốn ghi trước khi bạn cho phép.'
  );
  var ownsLabel = T('I can say what this role owns and name one hand-off.', 'Tôi có thể nói vai trò này sở hữu những gì và gọi tên một hand-off.');

  function documented(name, source) {
    return {
      status: 'documented',
      note: T(
        'Compared with the roles index and the HVE guide index: the primary stages agree. Commands and modes come from the ' + name + ' page. The responsibilities are this site\'s own summary.',
        'Đã đối chiếu với trang chỉ mục vai trò và trang chỉ mục HVE guide: các stage chính khớp nhau. Lệnh và mode lấy từ trang ' + name + '. Phần trách nhiệm là bản tóm tắt của site này.'
      ),
      source: source,
      verified: VERIFIED
    };
  }

  function alpha(note, source) { return { status: 'alpha', note: note, source: source, verified: VERIFIED }; }

  function roleTitle(name) { return T('Optional: ' + name + ' role guide', 'Tùy chọn: hướng dẫn vai trò ' + name); }

  function guide(role, source, who, summary, stages, skills, canvases, responsibilities, handoffs, practice) {
    var view = { summary: summary, stages: stages, skills: skills };
    if (canvases) view.canvases = canvases;
    return { type: 'roleGuide', role: role, source: source, who: who, view: view, responsibilities: responsibilities, handoffs: handoffs, practice: practice };
  }

  function sample(en, vi) {
    return [{ type: 'text', text: promptIntro }, { type: 'prompt', label: promptLabel, text: T(en, vi) }];
  }

  function ownsCheck(stepId) {
    return { type: 'check', id: stepId + '-owns', kind: 'verify', label: ownsLabel };
  }

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'roles',
    group: 'hero',
    optional: true,
    title: T('Role guides', 'Hướng dẫn theo vai trò'),
    summary: T(
      'An optional guide to ten HVE role cards: nine roles and the Utility reference page. Each card shows the role\'s primary stages among the nine lifecycle stages, what it owns, and who it hands work to.',
      'Một hướng dẫn tùy chọn gồm mười thẻ vai trò của HVE: chín vai trò và trang tham khảo Utility. Mỗi thẻ cho thấy các stage chính của vai trò trong chín stage của vòng đời, sở hữu những gì và bàn giao công việc cho ai.'
    ),
    goal: T(
      'Find your HVE role, see where it works in the lifecycle, and know what it owns and hands off.',
      'Tìm vai trò HVE của bạn, biết nó làm việc ở đâu trong vòng đời và nó sở hữu, bàn giao những gì.'
    ),
    produces: [
      T('Your role and the lifecycle stages where it works.', 'Vai trò của bạn và các stage của vòng đời mà vai trò đó làm việc.'),
      T('One hand-off between two roles, in your own words.', 'Một hand-off giữa hai vai trò, nói bằng lời của bạn.')
    ],
    needs: [
      T('Nothing to install: the role cards are read-only.', 'Không cần cài gì: các thẻ vai trò chỉ để đọc.'),
      T('Optional: Contoso Workshop Assistant from the earlier modules, for four sample prompts.', 'Tùy chọn: Contoso Workshop Assistant từ các module trước, cho bốn prompt mẫu.')
    ],
    done: [
      T('I can find my role and open its card.', 'Tôi tìm được vai trò của mình và mở thẻ của nó.'),
      T('I can say what my role owns and name one hand-off.', 'Tôi nói được vai trò của mình sở hữu gì và gọi tên một hand-off.')
    ],
    facilitator: {
      minutes: 20,
      talkingPoints: [
        T(
          'Planning roles: TPM and BPM work mostly in Stages 2 to 5, the UX Designer in Stages 2, 3, 6 and 7. The BPM guide is in beta and the UX Designer pages disagree on stages, so both are labelled alpha.',
          'Các vai trò lập kế hoạch: TPM và BPM chủ yếu ở Stage 2 đến 5, UX Designer ở Stage 2, 3, 6 và 7. Guide BPM đang ở dạng beta và các trang UX Designer không thống nhất về stage, nên cả hai đều gắn nhãn alpha.'
        ),
        T(
          'Engineering roles: the Engineer, Tech Lead and New Contributor cover the RPI phases. A New Contributor grows into an Engineer through four milestones.',
          'Các vai trò kỹ thuật: Engineer, Tech Lead và New Contributor bao phủ các phase của RPI. New Contributor trở thành Engineer qua bốn milestone.'
        ),
        T(
          'Trust, data and operations roles: Security Architect, Data Scientist and SRE / Operations. The security and investigation skills only assist; a confirmed breach goes to human-led incident command.',
          'Các vai trò về an toàn, dữ liệu và vận hành: Security Architect, Data Scientist và SRE / Operations. Các skill bảo mật và điều tra chỉ hỗ trợ; vụ xâm nhập đã được xác nhận chuyển cho bộ phận chỉ huy sự cố do con người dẫn dắt.'
        ),
        T(
          'Utility is a reference page, not a role. The stage lists on the cards show primary stages only. In every role a person stays in charge: skills assist, and people read, decide and approve.',
          'Utility là một trang tham khảo, không phải vai trò. Danh sách stage trên các thẻ chỉ là các stage chính. Ở mọi vai trò, con người vẫn là người chịu trách nhiệm: skill hỗ trợ, còn con người đọc, quyết định và duyệt.'
        )
      ],
      checkpoints: [
        T(
          'Checkpoint: go around the room: each person names their role and reads its responsibilities line aloud.',
          'Điểm kiểm tra: lần lượt từng người nêu vai trò của mình và đọc to phần trách nhiệm của vai trò đó.'
        ),
        T('Checkpoint: ask two people to name a hand-off between their roles.', 'Điểm kiểm tra: mời hai người gọi tên một hand-off giữa hai vai trò của họ.'),
        T('Checkpoint: ask which role cards are labelled alpha, and why.', 'Điểm kiểm tra: hỏi những thẻ vai trò nào được gắn nhãn alpha, và vì sao.')
      ]
    },
    steps: [
      /* Overview */
      {
        id: 'roles-overview',
        optional: true,
        title: T('Optional: find your role and the lifecycle stages', 'Tùy chọn: tìm vai trò của bạn và các stage của vòng đời'),
        summary: T(
          'See the nine lifecycle stages and which roles work in each one, then pick the card that fits what you do.',
          'Xem chín stage của vòng đời và những vai trò làm việc ở mỗi stage, rồi chọn thẻ phù hợp với việc bạn làm.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The stage names, the "I want to..." table and the collaboration patterns were compared with the roles index and the lifecycle page.',
            'Các tên stage, bảng "I want to..." và các mẫu phối hợp được đối chiếu với trang chỉ mục vai trò và trang vòng đời.'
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
              'Biểu đồ xếp chín stage của vòng đời cùng các vai trò xem stage đó là stage chính.'
            )
          },
          {
            type: 'table',
            label: T('Which card should I open?', 'Tôi nên mở thẻ nào?'),
            head: [T('I want to...', 'Tôi muốn...'), T('Open this card', 'Mở thẻ này')],
            rows: [
              row('Write code, implement features, or fix bugs', 'Viết code, triển khai tính năng hoặc sửa lỗi', 'engineer', 'Engineer'),
              row('Plan projects, manage requirements, or track work', 'Lập kế hoạch dự án, quản lý yêu cầu hoặc theo dõi công việc', 'tpm', 'TPM'),
              row('Design architecture, review code, or set standards', 'Thiết kế kiến trúc, review code hoặc đặt ra tiêu chuẩn', 'tech-lead', 'Tech Lead'),
              row('Assess security, create security models, or review compliance', 'Đánh giá bảo mật, tạo security model hoặc review việc tuân thủ', 'security-architect', 'Security Architect'),
              row('Analyze data, build notebooks, or create dashboards', 'Phân tích dữ liệu, xây notebook hoặc tạo dashboard', 'data-scientist', 'Data Scientist'),
              row('Run Design Thinking workshops, design user experiences, or test prototypes', 'Chạy workshop Design Thinking, thiết kế trải nghiệm người dùng hoặc test prototype', 'ux-designer', 'UX Designer'),
              row('Manage infrastructure, handle incidents, or deploy', 'Quản lý hạ tầng, xử lý sự cố hoặc triển khai', 'sre-operations', 'SRE / Operations'),
              row('Define business outcomes or manage stakeholder alignment', 'Xác định kết quả kinh doanh hoặc giữ sự đồng thuận của các stakeholder', 'bpm', 'BPM'),
              row('Get started contributing to the project', 'Bắt đầu đóng góp cho dự án', 'new-contributor', 'New Contributor'),
              row('Use cross-cutting utilities (workflow state, docs, media)', 'Dùng các tiện ích dùng chung (trạng thái workflow, tài liệu, media)', 'utility', 'Utility')
            ]
          },
          {
            type: 'text',
            text: T(
              'Roles often work together. The HVE role guides name five common patterns:',
              'Các vai trò thường làm việc cùng nhau. Các role guide của HVE nêu năm mẫu phối hợp phổ biến:'
            )
          },
          {
            type: 'list',
            items: [
              T(
                '**Engineers and Tech Leads:** feature work with architecture review, standards and implementation guidance.',
                '**Engineer và Tech Lead:** phát triển tính năng với review kiến trúc, tiêu chuẩn và hướng dẫn triển khai.'
              ),
              T(
                '**TPMs and Security Architects:** secure launches that combine requirements, security model analysis and compliance checks.',
                '**TPM và Security Architect:** ra mắt an toàn, kết hợp yêu cầu, phân tích security model và kiểm tra tuân thủ.'
              ),
              T(
                '**Data Scientists and Engineers:** analytics pipelines, from data specification and notebook prototypes to production integration.',
                '**Data Scientist và Engineer:** pipeline phân tích, từ đặc tả dữ liệu và notebook mẫu đến tích hợp vào production.'
              ),
              T(
                '**New Contributors to Engineers:** onboarding grows from guided workflows to autonomous engineering.',
                '**New Contributor lên Engineer:** onboarding đi từ quy trình có hướng dẫn đến tự chủ làm kỹ thuật.'
              ),
              T(
                '**UX Designers and Engineers:** validated Design Thinking concepts feed RPI implementation workflows.',
                '**UX Designer và Engineer:** các concept Design Thinking đã được kiểm chứng đi vào quy trình triển khai RPI.'
              )
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            title: T('No UI Designer or Project Manager guide', 'Không có guide UI Designer hay Project Manager'),
            text: T(
              'The HVE role guides list no UI Designer or Project Manager role. The closest guides are [UX Designer](#roles-ux-designer), [TPM](#roles-tpm) and [BPM](#roles-bpm). Utility is a reference page, not a role.',
              'Các role guide của HVE không có vai trò UI Designer hay Project Manager. Các guide gần nhất là [UX Designer](#roles-ux-designer), [TPM](#roles-tpm) và [BPM](#roles-bpm). Utility là trang tham khảo, không phải vai trò.'
            )
          },
          {
            type: 'check',
            id: 'roles-overview-found',
            kind: 'verify',
            label: T('I can find my role in the table and open its card.', 'Tôi tìm được vai trò của mình trong bảng và mở thẻ của nó.')
          }
        ]
      },

      /* TPM */
      {
        id: 'roles-tpm',
        optional: true,
        title: roleTitle('TPM'),
        summary: T(
          'A TPM plans the work: Stages 2 to 5 and 8, from research and requirements to the backlog and sprints.',
          'TPM lập kế hoạch cho công việc: Stage 2 đến 5 và 8, từ nghiên cứu và yêu cầu đến backlog và các sprint.'
        ),
        verification: documented('TPM', 'urlRoleTpm'),
        blocks: [guide(
          'tpm', 'urlRoleTpm',
          ifYou('drive project planning, manage requirements, coordinate sprints, triage backlogs, or bridge business needs to technical delivery.', 'dẫn dắt việc lập kế hoạch dự án, quản lý yêu cầu, điều phối sprint, phân loại backlog hoặc nối nhu cầu kinh doanh với việc chuyển giao kỹ thuật.'),
          T(
            'A TPM turns research into requirements and a backlog, then keeps delivery on track.',
            'TPM biến kết quả nghiên cứu thành yêu cầu và backlog, rồi giữ cho việc chuyển giao đi đúng hướng.'
          ),
          [
            S(2, 'Research the problem with `{{skill:rpi}} phase=research` and map the work with `{{skill:backlog}} mode=plan discover`.', 'Nghiên cứu vấn đề bằng `{{skill:rpi}} phase=research` và khảo sát công việc bằng `{{skill:backlog}} mode=plan discover`.'),
            S(3, 'Write requirements with `{{skill:requirements}} mode=brd`, then `mode=prd`.', 'Viết yêu cầu bằng `{{skill:requirements}} mode=brd`, rồi `mode=prd`.'),
            S(4, 'Break the work down with the read-only `{{skill:backlog}} mode=decompose`; a reviewed handoff then applies it.', 'Phân rã công việc bằng `{{skill:backlog}} mode=decompose` (chỉ đọc); sau đó một handoff đã review mới áp dụng.'),
            S(5, 'Triage and plan sprints with `{{skill:backlog}} mode=plan`. It only plans: a separate `mode=execute run` applies the changes.', 'Phân loại và lập kế hoạch sprint bằng `{{skill:backlog}} mode=plan`. Lệnh này chỉ lập kế hoạch: `mode=execute run` riêng mới áp dụng thay đổi.'),
            S(8, 'Update work items, close milestones and track delivery.', 'Cập nhật work item, đóng milestone và theo dõi tiến độ chuyển giao.')
          ],
          ['requirements', 'backlog', 'design-thinking', 'ux-design', 'engagement-reporting', 'rpi'],
          null,
          [
            T('Owns the requirements documents and the shape of the backlog.', 'Sở hữu tài liệu yêu cầu và cấu trúc của backlog.'),
            T('Decides how work is triaged and sequenced into sprints.', 'Quyết định cách phân loại công việc và xếp vào các sprint.'),
            T('Reviews each proposed work item change before it is applied.', 'Review từng thay đổi work item được đề xuất trước khi áp dụng.'),
            T('Tracks delivery and closes out milestones.', 'Theo dõi tiến độ chuyển giao và đóng các milestone.')
          ],
          [
            H('engineer', 'Decomposed work items flow into the Engineer\'s RPI planning.', 'Các work item đã phân rã đi vào bước lập kế hoạch RPI của Engineer.'),
            H('security-architect', 'Secure launches pair requirements gathering with security model analysis and compliance checks.', 'Ra mắt an toàn cần kết hợp thu thập yêu cầu với phân tích security model và kiểm tra tuân thủ.')
          ],
          ['plan-run-phase-plan', 'plan-answer-decision', 'skills-more-skills']
        )].concat(
          sample(
            '{{skill:requirements}} mode=brd Draft requirements for trainers to correct outdated workshop information. Include acceptance criteria for citations. Do not edit code.',
            '{{skill:requirements}} mode=brd Soạn yêu cầu để giảng viên sửa thông tin workshop đã cũ. Thêm tiêu chí nghiệm thu nguồn trích dẫn. Không sửa code.'
          ),
          ownsCheck('roles-tpm')
        )
      },

      /* BPM */
      {
        id: 'roles-bpm',
        optional: true,
        title: roleTitle('BPM'),
        summary: T(
          'A BPM works on the business side: Stages 2 to 5, from discovery and the BRD to program milestones and user stories.',
          'BPM làm việc ở phía kinh doanh: Stage 2 đến 5, từ khám phá và BRD đến milestone của chương trình và user story.'
        ),
        verification: alpha(
          T(
            'The HVE page marks the BPM guide as beta. Its "BPM vs TPM" table lists Stages 2 to 4 for the BPM and 2 to 8 for the TPM, while the indexes and its walkthrough list 2 to 5, and the TPM page lists 2 to 5 and 8; this card follows the indexes and the TPM page.',
            'Trang HVE đánh dấu guide BPM là beta. Bảng "BPM vs TPM" liệt kê Stage 2 đến 4 cho BPM và 2 đến 8 cho TPM, còn các trang chỉ mục và phần walkthrough liệt kê 2 đến 5, và trang TPM liệt kê 2 đến 5 và 8; thẻ này theo các trang chỉ mục và trang TPM.'
          ),
          'urlRoleBpm'
        ),
        blocks: [guide(
          'bpm', 'urlRoleBpm',
          ifYou('define business outcomes, manage stakeholder alignment, or turn business needs into program-level plans.', 'xác định kết quả kinh doanh, giữ sự đồng thuận của các stakeholder hoặc biến nhu cầu kinh doanh thành kế hoạch cấp chương trình.'),
          T(
            'A BPM works at the business end of the lifecycle and shares planning and backlog skills with the TPM. The HVE guide is in beta.',
            'BPM làm việc ở phía kinh doanh của vòng đời và dùng chung các skill lập kế hoạch và backlog với TPM. Guide này của HVE đang ở dạng beta.'
          ),
          [
            S(2, 'Research with `{{skill:rpi}} phase=research` and turn meeting notes into requirements with `{{skill:requirements}} mode=meeting-intake`.', 'Nghiên cứu bằng `{{skill:rpi}} phase=research` và biến ghi chú cuộc họp thành yêu cầu bằng `{{skill:requirements}} mode=meeting-intake`.'),
            S(3, 'Write business requirements with `{{skill:requirements}} mode=brd`; `mode=hypothesis` and `mode=proposal` are advisory.', 'Viết yêu cầu kinh doanh bằng `{{skill:requirements}} mode=brd`; `mode=hypothesis` và `mode=proposal` mang tính tham vấn.'),
            S(4, 'Break business objectives into program milestones.', 'Chia mục tiêu kinh doanh thành các milestone của chương trình.'),
            S(5, 'Groom user stories with acceptance criteria using `{{skill:backlog}} mode=groom`.', 'Làm gọn user story kèm tiêu chí nghiệm thu bằng `{{skill:backlog}} mode=groom`.')
          ],
          ['requirements', 'engagement-reporting', 'backlog', 'rpi', 'ux-design', 'design-thinking', 'git-workflow'],
          null,
          [
            T('Owns the link from business outcomes to program milestones.', 'Sở hữu mối liên kết từ kết quả kinh doanh đến các milestone của chương trình.'),
            T('Aligns stakeholders and records their decisions as requirements.', 'Giữ sự đồng thuận của stakeholder và ghi quyết định của họ thành yêu cầu.'),
            T('Writes the user stories that planning starts from.', 'Viết các user story làm điểm xuất phát cho việc lập kế hoạch.')
          ],
          [
            H('tpm', 'The TPM covers Stages 2 to 5 and 8 with deeper technical involvement and decomposes business requirements into work items.', 'TPM bao phủ Stage 2 đến 5 và Stage 8 với mức tham gia kỹ thuật sâu hơn và phân rã yêu cầu kinh doanh thành work item.'),
            H('security-architect', 'Business requirements include compliance and security constraints; security plans check they are achievable.', 'Yêu cầu kinh doanh gồm các ràng buộc về tuân thủ và bảo mật; kế hoạch bảo mật kiểm tra xem chúng có khả thi không.')
          ],
          ['frame-run-phase-research', 'skills-more-skills']
        ), ownsCheck('roles-bpm')]
      },

      /* Engineer */
      {
        id: 'roles-engineer',
        optional: true,
        title: roleTitle('Engineer'),
        summary: T(
          'An Engineer researches, plans, builds and reviews each change: Stages 2, 3, 6, 7 and 8.',
          'Engineer nghiên cứu, lập kế hoạch, xây dựng và review từng thay đổi: Stage 2, 3, 6, 7 và 8.'
        ),
        verification: documented('Engineer', 'urlRoleEngineer'),
        blocks: [guide(
          'engineer', 'urlRoleEngineer',
          ifYou('write code, implement features, or fix bugs with the RPI workflow.', 'viết code, triển khai tính năng hoặc sửa lỗi bằng quy trình RPI.'),
          T(
            'An Engineer researches, plans, implements and reviews each change in RPI phases, then moves it forward with git.',
            'Engineer nghiên cứu, lập kế hoạch, triển khai và review từng thay đổi theo các phase của RPI, rồi đưa thay đổi đó đi tiếp bằng git.'
          ),
          [
            S(2, 'Research the codebase with `{{skill:rpi}} phase=research`.', 'Nghiên cứu codebase bằng `{{skill:rpi}} phase=research`.'),
            S(3, 'Plan the change with `{{skill:rpi}} phase=plan`.', 'Lập kế hoạch cho thay đổi bằng `{{skill:rpi}} phase=plan`.'),
            S(6, 'Implement with `{{skill:rpi}} phase=implement` or `phase=full`. The RPI Workflow canvas is optional.', 'Triển khai bằng `{{skill:rpi}} phase=implement` hoặc `phase=full`. Canvas RPI Workflow là tùy chọn.'),
            S(7, 'Review with `{{skill:rpi}} phase=review` and `{{skill:code-review}}`. The Code Review canvas is optional.', 'Review bằng `{{skill:rpi}} phase=review` và `{{skill:code-review}}`. Canvas Code Review là tùy chọn.'),
            S(8, 'Commit, open a pull request and merge with `{{skill:git-workflow}} mode=commit`, `mode=pr-github` and `mode=merge`.', 'Commit, mở pull request và merge bằng `{{skill:git-workflow}} mode=commit`, `mode=pr-github` và `mode=merge`.')
          ],
          ['rpi', 'code-review', 'git-workflow', 'hve-builder'],
          ['rpi-workflow', 'code-review'],
          [
            T('Owns a change from research to a merged pull request.', 'Sở hữu một thay đổi từ khâu nghiên cứu đến pull request đã merge.'),
            T('Decides how to build the change inside the agreed plan.', 'Quyết định cách xây dựng thay đổi trong phạm vi kế hoạch đã thống nhất.'),
            T('Reads each review finding and decides what to accept.', 'Đọc từng phát hiện của review và quyết định chấp nhận gì.'),
            T('Follows the standards and design decisions of the Tech Lead.', 'Tuân theo các tiêu chuẩn và quyết định thiết kế của Tech Lead.')
          ],
          [
            H('tech-lead', 'The Tech Lead validates design decisions while the Engineer implements.', 'Tech Lead xác nhận các quyết định thiết kế, còn Engineer triển khai.'),
            H('data-scientist', 'Engineers build production-grade versions of prototype analyses.', 'Engineer xây dựng phiên bản đạt chuẩn production của các phân tích mẫu.'),
            H('new-contributor', 'New Contributors move here after the onboarding milestones.', 'New Contributor chuyển sang guide này sau các milestone onboarding.')
          ],
          ['first-rpi-verify', 'plan-run-phase-plan', 'implement-run-phase-implement', 'review-run-phase-review', 'skills-code-review', 'skills-git-workflow']
        ), ownsCheck('roles-engineer')]
      },

      /* UX Designer */
      {
        id: 'roles-ux-designer',
        optional: true,
        title: roleTitle('UX Designer'),
        summary: T(
          'A UX Designer runs Design Thinking from user research to tested prototypes: Stages 2, 3, 6 and 7.',
          'UX Designer chạy Design Thinking từ nghiên cứu người dùng đến prototype đã được test: Stage 2, 3, 6 và 7.'
        ),
        verification: alpha(
          T(
            'The HVE pages disagree: the roles index lists Stages 2, 3, 6, 7 and 9, the HVE guide index lists 2, 3, 6 and 7, and the role page uses Design Thinking stages. This card shows 2, 3, 6 and 7.',
            'Các trang HVE không thống nhất: trang chỉ mục vai trò liệt kê Stage 2, 3, 6, 7 và 9, trang chỉ mục HVE guide liệt kê 2, 3, 6 và 7, còn trang vai trò dùng các stage của Design Thinking. Thẻ này hiển thị 2, 3, 6 và 7.'
          ),
          'urlRoleUxDesigner'
        ),
        blocks: [guide(
          'ux-designer', 'urlRoleUxDesigner',
          ifYou('run Design Thinking workshops, design user experiences, or test prototypes.', 'chạy workshop Design Thinking, thiết kế trải nghiệm người dùng hoặc test prototype.'),
          T(
            'A UX Designer moves from user research to tested concepts, then hands the validated result to engineering.',
            'UX Designer đi từ nghiên cứu người dùng đến các concept đã được test, rồi bàn giao kết quả đã kiểm chứng cho đội kỹ thuật.'
          ),
          [
            S(2, 'Scope and research with `{{skill:design-thinking}} mode=coach` (Methods 1 to 3), or frame user needs with `{{skill:ux-design}} mode=artifact op=frame-needs`.', 'Xác định phạm vi và nghiên cứu bằng `{{skill:design-thinking}} mode=coach` (Method 1 đến 3), hoặc đóng khung nhu cầu người dùng bằng `{{skill:ux-design}} mode=artifact op=frame-needs`.'),
            S(3, 'Brainstorm and shape user concepts (Methods 4 and 5), or use `{{skill:ux-design}} mode=artifact op=sketch-structure` and `op=decide-inclusion`.', 'Brainstorm và định hình các user concept (Method 4 và 5), hoặc dùng `{{skill:ux-design}} mode=artifact op=sketch-structure` và `op=decide-inclusion`.'),
            S(6, 'Build lo-fi prototypes (Method 6) with `{{skill:design-thinking}} mode=coach`.', 'Xây prototype lo-fi (Method 6) bằng `{{skill:design-thinking}} mode=coach`.'),
            S(7, 'Test hi-fi prototypes with users (Methods 7 and 8), and pair it with `{{skill:accessibility}} mode=review` and `{{skill:ux-design}} mode=coach moment=critique`.', 'Test prototype hi-fi cùng người dùng (Method 7 và 8), đi kèm `{{skill:accessibility}} mode=review` và `{{skill:ux-design}} mode=coach moment=critique`.')
          ],
          ['design-thinking', 'ux-design', 'accessibility', 'rpi'],
          null,
          [
            T('Owns the user research and the design concepts that come from it.', 'Sở hữu nghiên cứu người dùng và các concept thiết kế rút ra từ đó.'),
            T('Validates concepts by testing with real users.', 'Kiểm chứng concept bằng cách test với người dùng thật.'),
            T('Checks accessibility and critiques the design before handoff.', 'Kiểm tra khả năng truy cập và phản biện thiết kế trước khi bàn giao.')
          ],
          [
            H('engineer', 'Validated concepts from Method 5 become requirements for engineering sprints.', 'Các concept đã kiểm chứng từ Method 5 trở thành yêu cầu cho các sprint kỹ thuật.'),
            H('tpm', 'Scope conversations (Method 1) align with TPM stakeholder management.', 'Các cuộc trao đổi về phạm vi (Method 1) khớp với việc quản lý stakeholder của TPM.'),
            H('bpm', 'Research findings strengthen the business justification in the BRD.', 'Kết quả nghiên cứu củng cố phần luận chứng kinh doanh trong BRD.')
          ],
          ['skills-accessibility']
        )].concat(
          sample(
            '{{skill:ux-design}} mode=coach moment=critique Can a new learner distinguish a sourced answer from a missing one in Contoso Workshop Assistant? Critique the two states. Do not edit code.',
            '{{skill:ux-design}} mode=coach moment=critique Học viên mới có phân biệt được câu trả lời có nguồn và câu thiếu dữ kiện trong Contoso Workshop Assistant không? Phản biện hai trạng thái. Không sửa code.'
          ),
          ownsCheck('roles-ux-designer')
        )
      },

      /* Tech Lead */
      {
        id: 'roles-tech-lead',
        optional: true,
        title: roleTitle('Tech Lead'),
        summary: T(
          'A Tech Lead shapes the design and the standards: Stages 2, 3, 6, 7 and 9.',
          'Tech Lead định hình thiết kế và các tiêu chuẩn: Stage 2, 3, 6, 7 và 9.'
        ),
        verification: documented('Tech Lead', 'urlRoleTechLead'),
        blocks: [guide(
          'tech-lead', 'urlRoleTechLead',
          ifYou('design architecture, review code, set standards, or maintain team customizations.', 'thiết kế kiến trúc, review code, đặt ra tiêu chuẩn hoặc duy trì các customization của nhóm.'),
          T(
            'A Tech Lead shapes the design and the standards, and checks that the work follows them.',
            'Tech Lead định hình thiết kế và các tiêu chuẩn, rồi kiểm tra công việc có tuân theo chúng không.'
          ),
          [
            S(2, 'Explore design options with `{{skill:rpi}} phase=research`.', 'Khám phá các phương án thiết kế bằng `{{skill:rpi}} phase=research`.'),
            S(3, 'Record decisions with `{{skill:architecture}} mode=adr` and draw the design with `mode=diagrams`.', 'Ghi lại các quyết định bằng `{{skill:architecture}} mode=adr` và vẽ thiết kế bằng `mode=diagrams`.'),
            S(6, 'Guide engineers with the rules in `.github/instructions/` and `{{skill:hve-builder}}`.', 'Hướng dẫn engineer bằng các quy tắc trong `.github/instructions/` và `{{skill:hve-builder}}`.'),
            S(7, 'Review with `{{skill:code-review}}` and `{{skill:rpi}} phase=review`; `refine` is optional.', 'Review bằng `{{skill:code-review}}` và `{{skill:rpi}} phase=review`; `refine` là tùy chọn.'),
            S(9, 'Keep customizations healthy with `{{skill:hve-builder}}` modes such as `review` and `improve`.', 'Giữ các customization luôn tốt bằng các mode của `{{skill:hve-builder}}` như `review` và `improve`.')
          ],
          ['architecture', 'code-review', 'rpi', 'hve-builder', 'documentation', 'git-workflow'],
          ['code-review'],
          [
            T('Owns architecture decisions and the written record of them.', 'Sở hữu các quyết định kiến trúc và bản ghi bằng văn bản của chúng.'),
            T('Sets the standards engineers follow, through instruction files and customizations.', 'Đặt ra các tiêu chuẩn để engineer tuân theo, qua các tệp instruction và customization.'),
            T('Reviews work against those standards before it merges.', 'Review công việc theo các tiêu chuẩn đó trước khi merge.')
          ],
          [
            H('engineer', 'Architecture decisions feed implementation: the Tech Lead sets standards and reviews, the Engineer builds.', 'Quyết định kiến trúc đi vào khâu triển khai: Tech Lead đặt tiêu chuẩn và review, Engineer xây dựng.'),
            H('security-architect', 'Security models inform architecture decisions and the overall system design.', 'Các security model làm căn cứ cho quyết định kiến trúc và thiết kế tổng thể của hệ thống.'),
            H('tpm', 'Architecture shapes product requirements and sprint planning.', 'Kiến trúc định hình yêu cầu sản phẩm và việc lập kế hoạch sprint.')
          ],
          ['skills-code-review', 'review-run-phase-review', 'team-settings-rules']
        )].concat(
          sample(
            '{{skill:architecture}} mode=adr Record a decision: embed the five documents in app.js or load them separately. Explain the effect on opening index.html offline. Do not edit code.',
            '{{skill:architecture}} mode=adr Ghi quyết định: nhúng năm tài liệu vào app.js hay nạp riêng. Giải thích ảnh hưởng khi mở index.html ngoại tuyến. Không sửa code.'
          ),
          ownsCheck('roles-tech-lead')
        )
      },

      /* Security Architect */
      {
        id: 'roles-security-architect',
        optional: true,
        title: roleTitle('Security Architect'),
        summary: T(
          'A Security Architect adds threat planning and security review: Stages 2, 3, 7 and 9.',
          'Security Architect bổ sung việc lập kế hoạch về mối đe dọa và review bảo mật: Stage 2, 3, 7 và 9.'
        ),
        verification: documented('Security Architect', 'urlRoleSecurityArchitect'),
        blocks: [guide(
          'security-architect', 'urlRoleSecurityArchitect',
          ifYou('assess security, create security models, review compliance, or investigate incidents.', 'đánh giá bảo mật, tạo security model, review việc tuân thủ hoặc điều tra sự cố.'),
          T(
            'A Security Architect works at four stages. The HVE security skills are assistive tools only: they do not replace professional security tooling or qualified review.',
            'Security Architect làm việc ở bốn stage. Các skill bảo mật của HVE chỉ là công cụ hỗ trợ: chúng không thay thế công cụ bảo mật chuyên nghiệp hay việc review của người có chuyên môn.'
          ),
          [
            S(2, 'Research the threat landscape with `{{skill:rpi}} phase=research`.', 'Nghiên cứu bối cảnh mối đe dọa bằng `{{skill:rpi}} phase=research`.'),
            S(3, 'Plan with `{{skill:security}} mode=planning` (STRIDE) and `{{skill:requirements}} mode=risk-register`; add `{{skill:supply-chain}}`, `{{skill:responsible-ai}}` or `{{skill:privacy}}` planning when it applies.', 'Lập kế hoạch bằng `{{skill:security}} mode=planning` (STRIDE) và `{{skill:requirements}} mode=risk-register`; thêm phần lập kế hoạch của `{{skill:supply-chain}}`, `{{skill:responsible-ai}}` hoặc `{{skill:privacy}}` khi phù hợp.'),
            S(7, 'Review with `{{skill:security}} mode=review`, `{{skill:supply-chain}} mode=vex` and `{{skill:code-review}} vectors=security`.', 'Review bằng `{{skill:security}} mode=review`, `{{skill:supply-chain}} mode=vex` và `{{skill:code-review}} vectors=security`.'),
            S(9, 'Triage, find root causes and write postmortems with `{{skill:investigation}}`, and keep security models updated. Escalate a confirmed breach to human-led incident command.', 'Phân loại, tìm nguyên nhân gốc và viết postmortem bằng `{{skill:investigation}}`, đồng thời cập nhật các security model. Chuyển vụ xâm nhập đã được xác nhận cho bộ phận chỉ huy sự cố do con người dẫn dắt.')
          ],
          ['security', 'supply-chain', 'responsible-ai', 'privacy', 'requirements', 'investigation', 'code-review', 'rpi'],
          null,
          [
            T('Owns threat models and security plans for the product.', 'Sở hữu các threat model và kế hoạch bảo mật cho sản phẩm.'),
            T('Decides which security, privacy, supply-chain or responsible-AI risks need action.', 'Quyết định rủi ro nào về bảo mật, quyền riêng tư, chuỗi cung ứng hoặc responsible AI cần xử lý.'),
            T('Reviews code and dependencies for drift from the security plan.', 'Review code và các dependency để phát hiện sai lệch so với kế hoạch bảo mật.'),
            T('Keeps the security models current as the system evolves.', 'Giữ các security model luôn cập nhật khi hệ thống phát triển.')
          ],
          [
            H('tpm', 'Security requirements go into the BRD and PRD, and security models inform compliance gates.', 'Yêu cầu bảo mật đi vào BRD và PRD, còn security model làm căn cứ cho các cổng tuân thủ.'),
            H('tech-lead', 'Security models shape architecture choices and the overall system design.', 'Security model định hình các lựa chọn kiến trúc và thiết kế tổng thể của hệ thống.'),
            H('sre-operations', 'Operational security, incident response and monitoring link security planning to production.', 'Bảo mật vận hành, ứng phó sự cố và giám sát nối kế hoạch bảo mật với môi trường production.')
          ],
          ['skills-security', 'skills-code-review']
        ), ownsCheck('roles-security-architect')]
      },

      /* Data Scientist */
      {
        id: 'roles-data-scientist',
        optional: true,
        title: roleTitle('Data Scientist'),
        summary: T(
          'A Data Scientist goes from data sources to analyses and tested pipelines: Stages 2, 3, 6, 7 and 8.',
          'Data Scientist đi từ nguồn dữ liệu đến các phân tích và pipeline đã được test: Stage 2, 3, 6, 7 và 8.'
        ),
        verification: documented('Data Scientist', 'urlRoleDataScientist'),
        blocks: [guide(
          'data-scientist', 'urlRoleDataScientist',
          ifYou('analyze data, build notebooks or models, or create dashboards.', 'phân tích dữ liệu, xây notebook hoặc mô hình, hay tạo dashboard.'),
          T(
            'A Data Scientist moves from data sources to cataloged specifications, analyses and tested pipelines, and builds an evaluation dataset when an AI system is involved.',
            'Data Scientist đi từ nguồn dữ liệu đến các đặc tả đã lập danh mục, các phân tích và pipeline đã được test, và xây bộ dữ liệu đánh giá (evaluation) khi có hệ thống AI.'
          ),
          [
            S(2, 'Research the data sources with `{{skill:rpi}} phase=research`.', 'Nghiên cứu các nguồn dữ liệu bằng `{{skill:rpi}} phase=research`.'),
            S(3, 'Catalog data with `{{skill:data-engineering}} mode=catalog` and check feasibility with `{{skill:data-science}} mode=feasibility`.', 'Lập danh mục dữ liệu bằng `{{skill:data-engineering}} mode=catalog` và kiểm tra tính khả thi bằng `{{skill:data-science}} mode=feasibility`.'),
            S(6, 'Build with `{{skill:data-science}} mode=analysis` or `mode=ml`, and `{{skill:data-engineering}} mode=dataops`.', 'Xây dựng bằng `{{skill:data-science}} mode=analysis` hoặc `mode=ml`, và `{{skill:data-engineering}} mode=dataops`.'),
            S(7, 'Validate with `{{skill:data-engineering}} mode=testing` and `mode=observability`, and evaluate AI behavior with `{{skill:ai-evaluation}}`.', 'Kiểm chứng bằng `{{skill:data-engineering}} mode=testing` và `mode=observability`, đồng thời đánh giá hành vi AI bằng `{{skill:ai-evaluation}}`.'),
            S(8, 'Commit with `{{skill:git-workflow}}` and write up the work with `{{skill:documentation}}`.', 'Commit bằng `{{skill:git-workflow}}` và viết tài liệu cho công việc bằng `{{skill:documentation}}`.')
          ],
          ['data-science', 'data-engineering', 'ai-evaluation', 'rpi', 'git-workflow', 'documentation'],
          null,
          [
            T('Researches the data sources and owns the specifications and analyses built on them.', 'Nghiên cứu các nguồn dữ liệu và sở hữu các đặc tả và phân tích xây dựng trên đó.'),
            T('Decides whether the data supports a feature before building it.', 'Quyết định dữ liệu có đủ hỗ trợ một tính năng hay không trước khi xây dựng.'),
            T('Checks data quality and model results through testing and evaluation.', 'Kiểm tra chất lượng dữ liệu và kết quả mô hình qua test và evaluation.'),
            T('Packages notebooks, dashboards and documentation for stakeholders.', 'Đóng gói notebook, dashboard và tài liệu cho các stakeholder.')
          ],
          [
            H('engineer', 'Engineers build production-grade versions of prototype analyses.', 'Engineer xây dựng phiên bản đạt chuẩn production của các phân tích mẫu.'),
            H('tpm', 'Data requirements feed product specifications, and analytics capabilities shape feature definitions.', 'Yêu cầu về dữ liệu đi vào đặc tả sản phẩm, còn năng lực phân tích định hình cách xác định tính năng.')
          ],
          []
        ), ownsCheck('roles-data-scientist')]
      },

      /* SRE / Operations */
      {
        id: 'roles-sre-operations',
        optional: true,
        title: roleTitle('SRE / Operations'),
        summary: T(
          'SRE / Operations sets up environments, ships infrastructure changes and handles incidents: Stages 1, 3, 6, 8 and 9.',
          'SRE / Operations thiết lập môi trường, chuyển giao thay đổi hạ tầng và xử lý sự cố: Stage 1, 3, 6, 8 và 9.'
        ),
        verification: documented('SRE / Operations', 'urlRoleSreOperations'),
        blocks: [guide(
          'sre-operations', 'urlRoleSreOperations',
          ifYou('manage infrastructure, handle incidents, or deploy changes.', 'quản lý hạ tầng, xử lý sự cố hoặc triển khai thay đổi.'),
          T(
            'An SRE works from environment setup to operations. The security and investigation skills are assistive tools only.',
            'SRE làm việc từ khâu thiết lập môi trường đến vận hành. Các skill bảo mật và điều tra chỉ là công cụ hỗ trợ.'
          ),
          [
            S(1, 'Set up the environment and the infrastructure-as-code structure.', 'Thiết lập môi trường và cấu trúc infrastructure as code.'),
            S(3, 'Plan SLOs and telemetry with `{{skill:architecture}} mode=slo` and `mode=telemetry`, and security with `{{skill:security}} mode=planning` and `{{skill:supply-chain}}`.', 'Lập kế hoạch SLO và telemetry bằng `{{skill:architecture}} mode=slo` và `mode=telemetry`, còn bảo mật bằng `{{skill:security}} mode=planning` và `{{skill:supply-chain}}`.'),
            S(6, 'Write infrastructure as code with `{{skill:rpi}} phase=implement` or `phase=full`.', 'Viết infrastructure as code bằng `{{skill:rpi}} phase=implement` hoặc `phase=full`.'),
            S(8, 'Commit and open pull requests with `{{skill:git-workflow}} mode=commit` and `mode=pr-github`, and review infrastructure changes with `{{skill:code-review}}`.', 'Commit và mở pull request bằng `{{skill:git-workflow}} mode=commit` và `mode=pr-github`, rồi review các thay đổi hạ tầng bằng `{{skill:code-review}}`.'),
            S(9, 'Investigate incidents with `{{skill:investigation}}`. Escalate a confirmed security breach to human-led incident command.', 'Điều tra sự cố bằng `{{skill:investigation}}`. Chuyển vụ xâm nhập bảo mật đã được xác nhận cho bộ phận chỉ huy sự cố do con người dẫn dắt.')
          ],
          ['investigation', 'rpi', 'code-review', 'security', 'supply-chain', 'architecture', 'git-workflow'],
          ['code-review'],
          [
            T('Owns environments, infrastructure as code and the deployment pipelines.', 'Sở hữu các môi trường, infrastructure as code và các pipeline triển khai.'),
            T('Sets the SLO and telemetry plans that show whether production is healthy.', 'Đặt ra kế hoạch SLO và telemetry cho biết production có khỏe mạnh hay không.'),
            T('Runs incident triage and root cause analysis, and hands confirmed security breaches to human-led incident command.', 'Thực hiện phân loại sự cố và phân tích nguyên nhân gốc, đồng thời chuyển vụ xâm nhập bảo mật đã xác nhận cho bộ phận chỉ huy sự cố do con người dẫn dắt.')
          ],
          [
            H('security-architect', 'Security models inform operational controls, and operational security connects back to security planning.', 'Security model làm căn cứ cho các biện pháp kiểm soát vận hành, còn bảo mật vận hành nối ngược về kế hoạch bảo mật.'),
            H('engineer', 'Deployment pipelines serve both roles, so reliability needs both kinds of work.', 'Pipeline triển khai phục vụ cả hai vai trò, nên độ tin cậy cần cả hai loại công việc.'),
            H('tech-lead', 'Infrastructure architecture decisions shape operations, and IaC standards keep environments consistent.', 'Quyết định kiến trúc hạ tầng định hình việc vận hành, còn chuẩn IaC giữ các môi trường nhất quán.')
          ],
          ['skills-code-review', 'skills-git-workflow', 'skills-more-skills']
        ), ownsCheck('roles-sre-operations')]
      },

      /* New Contributor */
      {
        id: 'roles-new-contributor',
        optional: true,
        title: roleTitle('New Contributor'),
        summary: T(
          'A New Contributor grows through four milestones: Stages 1, 2, 6 and 7.',
          'New Contributor trưởng thành qua bốn milestone: Stage 1, 2, 6 và 7.'
        ),
        verification: documented('New Contributor', 'urlRoleNewContributor'),
        blocks: [guide(
          'new-contributor', 'urlRoleNewContributor',
          ifYou('are getting started with contributing to a project and want a guided path to independent work.', 'mới bắt đầu đóng góp cho một dự án và muốn có một lộ trình có hướng dẫn để tiến tới làm việc độc lập.'),
          T(
            'A New Contributor grows through four milestones: setup and exploration, guided workflow, independent workflow and autonomous engineering.',
            'New Contributor trưởng thành qua bốn milestone: thiết lập và khám phá, quy trình có hướng dẫn, quy trình độc lập và làm kỹ thuật tự chủ.'
          ),
          [
            S(1, 'Install HVE and complete the first interaction.', 'Cài HVE và hoàn thành lần tương tác đầu tiên.'),
            S(2, 'Research with `{{skill:rpi}} phase=research` when local files cannot answer a question.', 'Nghiên cứu bằng `{{skill:rpi}} phase=research` khi các tệp cục bộ không trả lời được một câu hỏi.'),
            S(6, 'Plan with `{{skill:rpi}} phase=plan`, then implement with `phase=implement`. `phase=full` and the optional RPI Workflow canvas come in Milestone 3.', 'Lập kế hoạch bằng `{{skill:rpi}} phase=plan`, rồi triển khai bằng `phase=implement`. `phase=full` và canvas RPI Workflow tùy chọn xuất hiện ở Milestone 3.'),
            S(7, 'Review with `{{skill:rpi}} phase=review` or `{{skill:code-review}}` before committing.', 'Review bằng `{{skill:rpi}} phase=review` hoặc `{{skill:code-review}}` trước khi commit.')
          ],
          ['rpi', 'code-review', 'git-workflow'],
          ['rpi-workflow'],
          [
            T('Works through the four milestones in order.', 'Đi qua bốn milestone theo thứ tự.'),
            T('Starts small: research is optional, and planning comes before implementing.', 'Bắt đầu từ việc nhỏ: research là tùy chọn, và lập kế hoạch đi trước khi triển khai.'),
            T('Reads each plan and result before accepting it.', 'Đọc từng kế hoạch và kết quả trước khi chấp nhận.')
          ],
          [
            H('engineer', 'After the milestones, move to the Engineer guide for day-to-day engineering workflows.', 'Sau các milestone, hãy chuyển sang guide của Engineer cho các quy trình kỹ thuật hằng ngày.')
          ],
          ['start-what-is-hve', 'first-rpi-verify', 'plan-run-phase-plan']
        )].concat(
          sample(
            '{{skill:rpi}} phase=walkthrough Walk me through app.js in Contoso Workshop Assistant, part by part. Do not change any files.',
            '{{skill:rpi}} phase=walkthrough Dẫn tôi đi qua app.js của Contoso Workshop Assistant, từng phần một. Không thay đổi tệp nào.'
          ),
          ownsCheck('roles-new-contributor')
        )
      },

      /* Utility */
      {
        id: 'roles-utility',
        optional: true,
        title: T('Optional: Utility reference page', 'Tùy chọn: trang tham khảo Utility'),
        summary: T(
          'Utility is not a role. It is a reference page for helpers that every role can use.',
          'Utility không phải là vai trò. Đó là trang tham khảo về các công cụ mà mọi vai trò đều có thể dùng.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The Utility page says it serves work that spans several roles or stages, and both indexes list all stages for it. This site treats it as a reference page, not a role, and shows no stages.',
            'Trang Utility nói nó phục vụ công việc trải rộng nhiều vai trò hoặc stage, và cả hai trang chỉ mục đều liệt kê mọi stage cho nó. Site này coi đây là trang tham khảo, không phải vai trò, và không hiển thị stage nào.'
          ),
          source: 'urlRoleUtility',
          verified: VERIFIED
        },
        blocks: [
          guide(
            'utility', 'urlRoleUtility',
            T(
              'Open this page if you want cross-cutting utilities such as workflow state, documentation, media, git, installation and customizations. It is a reference page, not a role.',
              'Mở trang này nếu bạn cần các tiện ích dùng chung như trạng thái workflow, tài liệu, media, git, cài đặt và customization. Đây là trang tham khảo, không phải vai trò.'
            ),
            T(
              'The page groups helpers by use. Read it next to your own role card.',
              'Trang này nhóm các công cụ theo mục đích sử dụng. Hãy đọc nó cạnh thẻ vai trò của bạn.'
            ),
            [], [], null, [], [], []
          ),
          {
            type: 'check',
            id: 'roles-utility-owns',
            kind: 'verify',
            label: T('I know Utility is not a role and what it is for.', 'Tôi biết Utility không phải là vai trò và nó dùng để làm gì.')
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
