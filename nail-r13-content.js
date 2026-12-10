/* DPRO NAIL R13C: role-based guide, print and real-screen tour share verified UI labels. */
window.NailR13Content={
  "owner": {
    "label": "オーナーPC",
    "page": "owner.html",
    "items": [
      {
        "title": "初回ログインと店舗確認",
        "how": "管理コードを入力し「管理画面を開く」。本番は契約店舗の認証を使用。別店舗の情報を操作しない。",
        "note": "開けない場合は管理者へ確認。公開DEMOのコードは1234。",
        "target": "#sidebar .brand"
      },
      {
        "title": "ダッシュボード",
        "how": "本日の予約・今月の予約・顧客・カルテ・公開デザインの件数を確認。対象カードから詳細へ。",
        "note": "— は未取得。更新で再取得。",
        "target": "[data-view=\"dashboard\"]"
      },
      {
        "title": "本日の施術",
        "how": "日付を選び予約一覧を確認。来店・準備・施術中・会計待ち・完了を対象予約に合わせて更新。",
        "note": "対象者と状態を確認して実行。誤操作時は管理者へ相談。",
        "target": "[data-view=\"today\"]"
      },
      {
        "title": "カレンダー",
        "how": "月・週・日を切替え、表示日や担当者を選び有効予約を確認。",
        "note": "閲覧専用。予約作成・変更は既存の操作画面で行う。",
        "target": "[data-view=\"calendar\"]"
      },
      {
        "title": "顧客・カルテ",
        "how": "名前・電話番号・LINE名で検索し、顧客詳細で予約・カルテ・写真・次回来店目安を確認。カルテは対象者を確認して保存。",
        "note": "顧客を取り違えない。施術カルテ一覧はダッシュボードのカルテカードから。写真は本人同意を確認。",
        "target": "[data-view=\"customers\"]"
      },
      {
        "title": "デザインカタログ",
        "how": "「新しいデザイン」から名称・価格・説明等を登録し保存後に写真を追加。公開状態を確認。",
        "note": "公開中の有効デザインが予約画面へ反映。反映前に内容を確認。",
        "target": "[data-view=\"designs\"]"
      },
      {
        "title": "電話・店頭予約",
        "how": "電話・店頭・Instagram等から予約内容、担当、営業日、空き時間、顧客情報を選び登録。",
        "note": "30分単位。重複・過去枠や空きなしは登録せず別枠を選ぶ。",
        "target": "[data-view=\"manual\"]"
      },
      {
        "title": "再来店フォロー",
        "how": "対象一覧とLINE文面を確認。必要な文面をコピーし、対応後に対応済みにする。",
        "note": "コピーだけでは送信されない。未来の有効予約がある顧客は対象外。",
        "target": "[data-view=\"followups\"]"
      },
      {
        "title": "店舗設定",
        "how": "基本設定、メニュー・スタッフを確認し、変更内容を確かめて保存。",
        "note": "既存予約への影響を確認。権限のない変更はしない。",
        "target": "[data-view=\"settings\"]"
      },
      {
        "title": "システム確認",
        "how": "システム確認から一括チェック。Worker・DB・Storage・既存/NEXT APIの結果を確認。",
        "note": "失敗項目はログを保守担当へ。管理コードを削除すると再認証が必要。",
        "target": "[data-view=\"check\"]"
      }
    ]
  },
  "ipad": {
    "label": "店頭iPad",
    "page": "owner-ipad.html",
    "items": [
      {
        "title": "初回ログイン",
        "how": "管理コードで店頭画面を開く。本番は契約店舗の認証に従う。",
        "note": "開けないときは店舗管理者へ。",
        "target": ".hero h1"
      },
      {
        "title": "本日の施術",
        "how": "日付を選び、本日の予約または来店済み・会計待ち・完了カードで絞り込む。予約を選んで施術オペレーションへ。",
        "note": "対象者と日時を確認して操作。",
        "target": "[data-view=\"today\"]"
      },
      {
        "title": "来店・施術進捗",
        "how": "予約を選び、来店、準備、施術中、会計待ち、完了の進捗を更新。",
        "note": "状態と対象予約を確認。",
        "target": "[data-view=\"today\"]"
      },
      {
        "title": "施術カルテ・写真",
        "how": "施術画面で前回カルテを確認、必要ならコピーし、形・長さ・色等を入力して保存。写真は保存後に登録。",
        "note": "個人情報と写真の扱いに注意。削除は取り消せない場合がある。",
        "target": "[data-view=\"today\"]"
      },
      {
        "title": "会計・次回予約",
        "how": "施術結果を確認して会計・完了へ。次回予約で営業日・空き枠を確認して登録。",
        "note": "重複や空きなしは別枠へ。",
        "target": "[data-view=\"quick\"]"
      },
      {
        "title": "カレンダー",
        "how": "月・週・日、担当者と表示日を選択して有効予約を確認。",
        "note": "閲覧専用。",
        "target": "[data-view=\"calendar\"]"
      },
      {
        "title": "今日やること",
        "how": "LINE文面・未対応フォローを確認し、必要な文面をコピー、対応後に対応済みにする。",
        "note": "コピーだけでは送信されない。",
        "target": "[data-view=\"tasks\"]"
      },
      {
        "title": "電話・店頭予約",
        "how": "「電話・店頭予約」から予約種別・メニュー・担当・日付・空き枠・顧客を確認して登録。",
        "note": "30分単位。保存後に一覧を再確認。",
        "target": "[data-view=\"quick\"]"
      }
    ]
  },
  "staff": {
    "label": "スタッフ（限定権限）",
    "page": "owner-ipad.html",
    "items": [
      {
        "title": "スタッフ認証",
        "how": "店舗から案内されたスタッフ入口を利用。既存のスコープ付きセッションの認証を受ける。",
        "note": "専用入口が不明なら店舗管理者へ。管理者コードの流用をしない。",
        "target": ""
      },
      {
        "title": "本日の施術",
        "how": "本日の予約を確認し、自分の権限内の対象予約を選ぶ。",
        "note": "day.read の範囲。担当外の情報は扱わない。",
        "target": ""
      },
      {
        "title": "進捗更新",
        "how": "許可された予約について来店・施術などの進捗を更新。",
        "note": "workflow.write の範囲。その他の管理操作は管理者に依頼。",
        "target": ""
      },
      {
        "title": "権限・エラー",
        "how": "カレンダー範囲取得、管理設定、写真・カルテ等の管理機能はスタッフ権限で許可されているとは限らない。",
        "note": "権限エラーは操作を中止し管理者へ。",
        "target": ""
      }
    ]
  },
  "customer": {
    "label": "LINE予約のお客様",
    "page": "index.html",
    "items": [
      {
        "title": "予約内容を選ぶ",
        "how": "写真付きデザイン、メニュー、前回と同じ内容から選択。",
        "note": "公開DEMOでは架空情報だけを使用。",
        "target": "#progress .pstep:nth-child(1)"
      },
      {
        "title": "オフ・追加内容",
        "how": "オフ、長さ出し、補強などを選ぶ。施術時間が変わる場合がある。",
        "note": "内容に応じた予約可能枠が表示される。",
        "target": "#progress .pstep:nth-child(2)"
      },
      {
        "title": "担当ネイリスト",
        "how": "指名あり・なしを選択。指名なしは対応可能なスタッフへ。",
        "note": "空き状況により選択できない場合がある。",
        "target": "#progress .pstep:nth-child(3)"
      },
      {
        "title": "日付・時間",
        "how": "営業日候補から日付、30分単位の空き時間を選ぶ。",
        "note": "過去・満席・営業外の日時は選べない。",
        "target": "#progress .pstep:nth-child(4)"
      },
      {
        "title": "時間枠",
        "how": "終了予定・対応可能スタッフ数を確認して選択。",
        "note": "空き枠が変わった場合は選び直す。",
        "target": "#progress .pstep:nth-child(5)"
      },
      {
        "title": "お客様情報",
        "how": "初回は必要な氏名・電話番号等を入力し、相談内容を確認する。",
        "note": "本番はLINE本人確認。公開DEMOの電話検索は本番認証ではない。",
        "target": "#progress .pstep:nth-child(6)"
      },
      {
        "title": "最終確認・予約",
        "how": "確認画面で日時・内容・連絡先を確認し「この内容で予約する」。受付完了画面を確認。",
        "note": "変更・取消は会員ページへ。体験中は送信しない。",
        "target": "#progress .pstep:nth-child(7)"
      }
    ]
  },
  "member": {
    "label": "会員のお客様",
    "page": "member.html",
    "items": [
      {
        "title": "会員情報を確認",
        "how": "予約時と同じ端末の会員情報を確認。本番は本人確認に従う。",
        "note": "別端末の電話番号検索はDEMOのみ。",
        "target": "a[href=\"#memberCheck\"]"
      },
      {
        "title": "次回来店目安",
        "how": "最新カルテをもとに次回来店目安を確認。",
        "note": "未設定の場合はサロンへ相談。",
        "target": "a[href=\"#nextGuide\"]"
      },
      {
        "title": "予約確認・変更・キャンセル",
        "how": "有効な予約を確認。日時変更は空き時間を選び、取消は対象予約と確認画面を確かめて実行。",
        "note": "完了済み等は変更対象外。受付結果を確認。",
        "target": "a[href=\"#reservations\"]"
      },
      {
        "title": "前回と同じ内容で予約",
        "how": "前回のメニュー・オプション・担当条件を引き継ぎ日時を選ぶ。",
        "note": "空き枠と内容を確認してから予約。",
        "target": "a[href=\"#reservations\"]"
      },
      {
        "title": "施術履歴・前回デザイン",
        "how": "施術履歴で形・長さ・使用色・ジェル・次回目安を確認。",
        "note": "表示されない場合はサロンに確認。",
        "target": "a[href=\"#treatments\"]"
      },
      {
        "title": "相談・予約履歴",
        "how": "相談文面をコピーし必要なら自分でLINE相談。予約・変更・取消の履歴を確認。",
        "note": "文面コピーでは自動送信されない。",
        "target": "a[href=\"#consult\"]"
      },
      {
        "title": "端末を変更した場合",
        "how": "会員情報が異なる場合はサロンの案内に沿って本人確認。",
        "note": "デモIDリセットはDEMO用。実在の情報で試さない。",
        "target": "a[href=\"#history\"]"
      }
    ]
  },
  "check": {
    "label": "保守担当（SYSTEM CHECK）",
    "page": "system-check.html",
    "items": [
      {
        "title": "検査設定・総合検査",
        "how": "正しい店舗・認証を確認してNEXT総合検査を実行。",
        "note": "本番情報を共有しない。体験では検査ボタンを押さない。",
        "target": "a[href=\"#control\"]"
      },
      {
        "title": "バックエンド",
        "how": "Worker・Supabase・NEXT機能の各結果を確認。",
        "note": "失敗時は原因を記録して保守担当に報告。",
        "target": "a[href=\"#backend\"]"
      },
      {
        "title": "公開画面・データ",
        "how": "公開画面バージョン、データ件数、RLS・Storageを確認。",
        "note": "HTTP 200のみで完成と判定しない。",
        "target": "a[href=\"#screens\"]"
      },
      {
        "title": "確認URL・ログ",
        "how": "確認URLで対象を確認し総合検査ログを確認。",
        "note": "共有前に認証・個人情報を除去。",
        "target": "a[href=\"#logPanel\"]"
      },
      {
        "title": "営業前DEMO準備",
        "how": "営業前DEMO準備は共有デモデータの変更を伴う。",
        "note": "明示的な管理者許可が必要。ガイド・体験・QAから実行しない。",
        "target": "a[href=\"#control\"]"
      }
    ]
  }
};
