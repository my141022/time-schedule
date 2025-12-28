<?php
    $memberuid = isset($_POST['memberuid']) ? $_POST['memberuid'] : '';
    $owneruid = isset($_POST['owneruid']) ? $_POST['owneruid'] : '';
    $money = isset($_POST['money']) ? $_POST['money'] : '';
    $lebel = isset($_POST['lebel']) ? $_POST['lebel'] : '';
    $name = isset($_POST['name']) ? $_POST['name'] : '';
    $auth = isset($_POST['auth']) ? $_POST['auth'] : '';
    $db = isset($_POST['db']) ? $_POST['db'] : '';
    $referrer = isset($_SERVER['HTTP_REFERER']) ? $_SERVER['HTTP_REFERER'] : 'Unknown';
    // 入力データの検証
    if (empty($memberuid) || empty($owneruid) || empty($money) || empty($lebel)) {
        http_response_code(400); // 400 Bad Request
        echo json_encode(['error' => 'Missing or invalid input data.']);
        exit;
    }

?>


<!DOCTYPE html>
<html lang="ja">

<script type="module" src="js/utils.js"></script>
<script type="text/javascript" src="https://web.squarecdn.com/v1/square.js"></script>
<link rel="stylesheet" href="./css/square.css">
<script>
    var memberuid = <?php echo json_encode($memberuid); ?>;
    var money = <?php echo json_encode($money); ?>;
    var owneruid = <?php echo json_encode($owneruid); ?>;
    var lebel = <?php echo json_encode($lebel); ?>;
    var db = <?php echo json_encode($db); ?>;
    var auth = <?php echo json_encode($auth); ?>;
</script>
<script type="module" src="js/square.js"></script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<div class="soc-app 📚18-0-10rI2oH"
    style="--maker-color-neutral-0: #ffffff; --maker-color-neutral-10: #f1f1f1; --maker-color-neutral-20: #d3d3d3; --maker-color-neutral-80: #707070; --maker-color-neutral-90: #1b1b1b; --maker-color-neutral-100: #000000; --maker-color-primary: #006AFF; --maker-color-background: #F5f6F7; --maker-color-heading: #000000; --maker-color-body: #000000; --maker-color-elevation: #ffffff; --maker-color-overlay: rgba(0, 0, 0, 0.32); --maker-color-error-fill: #cd2026; --maker-font-heading-font-family: inherit; --maker-font-heading-font-weight: 600; --maker-font-body-font-family: inherit; --maker-font-body-font-weight: 400; --maker-font-label-font-family: inherit; --maker-font-label-font-weight: 500; --maker-shape-default-border-radius: 4px; --maker-shape-card-border-radius: 4px; --maker-shape-button-border-radius: 4px; --maker-shape-image-border-radius: 0px; --maker-shape-thumbnail-border-radius: 0px;">
    <!-- <div style="width: 100%;height:850px"></div> -->
    <div data-v-c6c5ef5c="">
        <div data-v-c6c5ef5c="" class="header"><span data-v-c6c5ef5c="" data-test-id="store-name"
                data-test-checkout-title="">
                identity
            </span></div>
        <div data-v-c6c5ef5c="" class="page">
            <div data-v-c6c5ef5c="" class="notice-container one-column">
                <div data-v-c6c5ef5c="" data-test-checkout-error-notice=""
                    class="notice 📚18-0-10M_oGn 📚18-0-10EiA8m 📚18-0-10_FcUo"
                    style="--color: var(--maker-color-neutral-90, #1b1b1b); --color-icon: #cd2026; --color-bg: #f6eceb; display: none;">
                    <div class="📚18-0-10ill5_">
                        <div class="📚18-0-10Ok3dF"><svg viewBox="0 0 24 24" class="📚18-0-10vCfSe 📚18-0-10Eo92s"
                                style="--color: #cd2026; --icon-size: 16px; --fill: #cd2026;">
                                <path fill-rule="evenodd"
                                    d="M11.229 1.023A11.026 11.026 0 007.08 2.16C3.999 3.705 1.806 6.612 1.186 9.975c-.136.733-.177 1.207-.177 2.025 0 .818.041 1.292.177 2.025a11.072 11.072 0 002.343 4.996 14.405 14.405 0 001.481 1.474c2.423 1.975 5.473 2.83 8.548 2.396a10.484 10.484 0 003.287-1.021 10.249 10.249 0 002.927-2.098 10.347 10.347 0 002.054-2.837c.803-1.594 1.165-3.127 1.165-4.935 0-1.808-.362-3.341-1.165-4.935a10.92 10.92 0 00-4.876-4.888 10.95 10.95 0 00-5.721-1.154m.613 6c-.31.048-.6.263-.743.552l-.074.15-.008 2.224c-.008 2.216-.008 2.225.056 2.4.137.37.528.641.927.641s.79-.271.927-.641c.064-.175.064-.184.056-2.4l-.008-2.224-.074-.15a1.012 1.012 0 00-1.059-.552m-.097 8.017c-.316.106-.532.289-.656.556-.096.208-.09.623.011.829.398.81 1.608.719 1.862-.14a1.266 1.266 0 00-.023-.634c-.071-.198-.299-.447-.501-.546-.194-.095-.513-.125-.693-.065">
                                </path>
                            </svg></div>
                        <div>

                        </div>
                    </div> <!---->
                </div> <!---->
            </div>
            <div data-v-586c949c="" class="order-link-page">
                <div data-v-49125d71="" data-v-586c949c="" class="content-section one-column"><!---->
                    <div data-v-49125d71="" class="default-content">
                        <div data-v-586c949c="" data-v-49125d71=""><!---->
                            <div id="app" class="cko-app 📚19-6-0rI2oH"
                                style="--maker-color-neutral-0: #ffffff; --maker-color-neutral-10: #f1f1f1; --maker-color-neutral-20: #d3d3d3; --maker-color-neutral-80: #707070; --maker-color-neutral-90: #1b1b1b; --maker-color-neutral-100: #000000; --maker-color-primary: #006AFF; --maker-color-background: #ffffff; --maker-color-heading: #000000; --maker-color-body: #000000; --maker-color-elevation: #ffffff; --maker-color-overlay: rgba(0, 0, 0, 0.32); --maker-color-error-fill: #cd2026; --maker-font-heading-font-family: inherit; --maker-font-heading-font-weight: 600; --maker-font-body-font-family: inherit; --maker-font-body-font-weight: 400; --maker-font-label-font-family: inherit; --maker-font-label-font-weight: 500; --maker-shape-default-border-radius: 4px; --maker-shape-card-border-radius: 4px; --maker-shape-button-border-radius: 4px; --maker-shape-image-border-radius: 0px; --maker-shape-thumbnail-border-radius: 0px;">
                                <div class="📚19-6-0QtxK6 📚19-6-0_EoEp"><!---->
                                    <div style="">
                                        <div>
                                            <div data-v-7626e978="" class="workflow-root">
                                                <div data-v-7626e978="" class="workflow-responsive-wrapper"><!---->
                                                    <div data-v-b6eb20fa="" data-v-7626e978=""
                                                        data-test-id="order-summary-header"
                                                        class="order-summary-header">
                                                        <div data-v-b6eb20fa="" data-test-order-summary-header-title=""
                                                            class="title">
                                                            <?php echo $name ?>のメンバーシップ
                                                        </div>
                                                        <div data-v-b6eb20fa="" data-test-order-summary-header-price="">
                                                            ¥<?php echo $money ?>

                                                            <span data-v-b6eb20fa=""
                                                                data-test-order-summary-header-price-cadence=""
                                                                class="subscription-secondary-text">
                                                                / 月
                                                            </span>
                                                        </div>
                                                        <div data-v-b6eb20fa=""
                                                            data-test-order-summary-header-subscription-end-date=""
                                                            class="subscription-end-date subscription-secondary-text">
                                                            (解約されるまで自動更新)
                                                        </div>
                                                    </div>
                                                    <div data-v-c86ef764="" data-v-7626e978=""
                                                        class="order-link-order-summary">
                                                        <div data-v-0328e53d="" data-v-c86ef764=""
                                                            data-test-id="order-summary"
                                                            class="checkout-section summary-section">
                                                            <header data-v-0328e53d="" class="checkout-section-header">
                                                                <div data-v-0328e53d=""
                                                                    class="checkout-section-header-text-container">
                                                                    <h2 data-v-0328e53d=""
                                                                        class="checkout-section-header-text 📚19-6-0uGevg 📚19-6-0MXP4r"
                                                                        style="--mobile-base-font-size: 16; --mobile-font-size-scale: 1.17; font-weight: 600; color: rgb(0, 0, 0);">
                                                                        ご注文内容
                                                                    </h2> <!---->
                                                                </div>
                                                                <div data-v-0328e53d=""
                                                                    class="checkout-section-header-toggle-container">
                                                                    <button data-v-0328e53d="" type="button"
                                                                        class="checkout-section-header-toggle 📚19-6-0_xxoX 📚19-6-0t5BZq"
                                                                        style="--color: #006AFF;"><!----> <span
                                                                            class="📚19-6-0qfj5z"><svg
                                                                                data-v-0328e53d=""
                                                                                xmlns="http://www.w3.org/2000/svg"
                                                                                width="16" height="16"
                                                                                viewBox="0 0 16 16" version="1.1"
                                                                                class="checkout-section-toggle-icon is-collapsed">
                                                                                <path
                                                                                    d="M 1.683 4.055 C 1.526 4.106, 1.455 4.153, 1.305 4.303 C 1.082 4.526, 1.006 4.710, 1.008 5.028 C 1.009 5.460, 0.805 5.230, 4.286 8.710 C 6.817 11.240, 7.431 11.838, 7.565 11.907 C 7.710 11.982, 7.763 11.992, 8 11.992 C 8.234 11.992, 8.292 11.981, 8.435 11.911 C 8.573 11.843, 9.113 11.316, 11.741 8.684 C 15.265 5.155, 14.994 5.463, 14.994 4.983 C 14.994 4.749, 14.986 4.712, 14.891 4.538 C 14.654 4.099, 14.191 3.908, 13.714 4.051 L 13.493 4.117 10.754 6.854 L 8.015 9.590 5.291 6.871 C 2.299 3.885, 2.470 4.037, 2.063 4.006 C 1.925 3.996, 1.826 4.008, 1.683 4.055"
                                                                                    fill-rule="evenodd"></path>
                                                                            </svg></span></button>
                                                                </div>
                                                            </header> <!---->
                                                            <div data-v-0328e53d="" class="checkout-section-content">
                                                            </div>
                                                        </div>
                                                    </div> <!---->
                                                    <div data-v-7626e978=""
                                                        class="order-link-workflow-divider 📚19-6-0_q2yX"
                                                        style="--divider-color: #d3d3d3; --divider-size: 1px;"></div>
                                                    <div data-v-4f002867="" data-v-7626e978=""
                                                        data-test-id="review-order" class="review-order"><!---->
                                                        <div data-v-7c5e355c="" data-v-4f002867=""
                                                            class="order-subtotals review-order-subtotals">
                                                            <div data-v-0754a168="" data-v-7c5e355c=""
                                                                class="subtotal-line-item">
                                                                <div data-v-0754a168=""
                                                                    class="subtotal-line-item-label"><span
                                                                        data-v-0754a168=""
                                                                        class="subtotal-line-item-label-text"><!---->
                                                                        小計
                                                                        <!----></span></div>
                                                                <div data-v-0754a168=""
                                                                    data-test-id="subtotal-line-item-price"
                                                                    class="subtotal-line-item-price">
                                                                    ¥<?php echo $money ?>
                                                                </div> <!---->
                                                            </div> <!----> <!----> <!----> <!----> <!----> <!---->
                                                            <div data-v-0754a168="" data-v-7c5e355c=""
                                                                class="subtotal-line-item is-important">
                                                                <div data-v-0754a168=""
                                                                    class="subtotal-line-item-label"><span
                                                                        data-v-0754a168=""
                                                                        class="subtotal-line-item-label-text"><!---->
                                                                        注文合計
                                                                        <!----></span></div>
                                                                <div data-v-0754a168=""
                                                                    data-test-id="subtotal-line-item-price"
                                                                    class="subtotal-line-item-price">
                                                                    ¥<?php echo $money ?>
                                                                </div> <!---->
                                                            </div> <!---->
                                                        </div> <!----> <!----> <!---->
                                                    </div>
                                                    <div data-v-7626e978=""
                                                        class="order-link-workflow-divider 📚19-6-0_q2yX"
                                                        style="--divider-color: #d3d3d3; --divider-size: 1px;"></div>
                                                    <div data-v-b0bee338="" data-v-7626e978=""><!---->
                                                        <div data-v-b0bee338=""
                                                            class="itemized-link-workflow-divider 📚19-6-0_q2yX"
                                                            style="--divider-color: #d3d3d3; --divider-size: 1px;">
                                                        </div>
                                                        <div data-v-b0bee338="">
                                                            <div data-v-451f5b94="" data-v-b0bee338=""
                                                                style="display: none;">
                                                                <div data-v-4eb42e5e="" data-v-451f5b94=""
                                                                    class="checkout-section-title-container">
                                                                    <h2 data-v-4eb42e5e=""
                                                                        class="checkout-section-title 📚19-6-0uGevg 📚19-6-0MXP4r"
                                                                        style="--mobile-base-font-size: 16; --mobile-font-size-scale: 1.17; font-weight: 600; color: rgb(0, 0, 0);">
                                                                        エクスプレスお会計
                                                                    </h2> <!---->
                                                                </div>
                                                                <div data-v-451f5b94=""><!----> <!----></div>
                                                                <div data-v-451f5b94="" class="divider 📚19-6-0_q2yX"
                                                                    style="--divider-color: #d3d3d3; --divider-size: 1px;">
                                                                </div>
                                                            </div>
                                                            <div data-v-d0ec7d02="" data-v-b0bee338="">
                                                                <div data-v-3d0a343a="" data-v-d0ec7d02=""
                                                                    class="collapsible-region">
                                                                    <div data-v-3d0a343a=""
                                                                        class="collapsible-region-header">
                                                                        <div data-v-3d0a343a=""
                                                                            class="collapsible-region-title">
                                                                            <div data-v-4eb42e5e="" data-v-d0ec7d02=""
                                                                                class="checkout-section-title-container"
                                                                                data-v-3d0a343a="">
                                                                                <h2 data-v-4eb42e5e=""
                                                                                    class="checkout-section-title 📚19-6-0uGevg 📚19-6-0MXP4r"
                                                                                    style="--mobile-base-font-size: 16; --mobile-font-size-scale: 1.17; font-weight: 600; color: rgb(0, 0, 0);">
                                                                                    Contact
                                                                                </h2> <!---->
                                                                            </div>
                                                                        </div> <!---->
                                                                    </div>
                                                                    <div data-v-3d0a343a=""
                                                                        class="collapsible-region-body">
                                                                        <div data-v-3d0a343a="">
                                                                            <div data-v-437e4982="" data-v-d0ec7d02=""
                                                                                data-test-id="contact-form"
                                                                                class="contact-form">
                                                                                <div data-v-72fe5709=""
                                                                                    data-v-437e4982=""
                                                                                    class="inline-message">
                                                                                    <div data-v-01fd6ac8=""
                                                                                        data-v-437e4982=""
                                                                                        class="wrapper"
                                                                                        data-dd-action-name="Contact Form - Phone Input"
                                                                                        data-v-72fe5709="">
                                                                                        <div data-v-01fd6ac8=""
                                                                                            class="📚19-6-0rIy1g">
                                                                                            <div
                                                                                                class="📚19-6-0i5cEi 📚19-6-0K9CIe">
                                                                                                <select
                                                                                                    autocomplete="country"
                                                                                                    class="📚19-6-0QHt8E 📚19-6-0YEaIi"><!---->
                                                                                                    <option value="JP">
                                                                                                        +81 日本
                                                                                                    </option>
                                                                                                    <option value="US">
                                                                                                        +1 アメリカ合衆国
                                                                                                    </option>
                                                                                                    <option value="CA">
                                                                                                        +1 カナダ
                                                                                                    </option>
                                                                                                    <option value="AU">
                                                                                                        +61 オーストラリア
                                                                                                    </option>
                                                                                                    <option value="GB">
                                                                                                        +44 イギリス
                                                                                                    </option>
                                                                                                    <option value="IE">
                                                                                                        +353 アイルランド
                                                                                                    </option>
                                                                                                    <option value="FR">
                                                                                                        +33 フランス
                                                                                                    </option>
                                                                                                    <option value="ES">
                                                                                                        +34 スペイン
                                                                                                    </option>
                                                                                                    <option value="AF">
                                                                                                        +93 アフガニスタン
                                                                                                    </option>
                                                                                                    <option value="AL">
                                                                                                        +355 アルバニア
                                                                                                    </option>
                                                                                                    <option value="DZ">
                                                                                                        +213 アルジェリア
                                                                                                    </option>
                                                                                                    <option value="AS">
                                                                                                        +1 684 米サモア
                                                                                                    </option>
                                                                                                    <option value="AD">
                                                                                                        +376 アンドラ
                                                                                                    </option>
                                                                                                    <option value="AO">
                                                                                                        +244 アンゴラ
                                                                                                    </option>
                                                                                                    <option value="AI">
                                                                                                        +1 264 アンギラ
                                                                                                    </option>
                                                                                                    <option value="AG">
                                                                                                        +1 268
                                                                                                        アンチグアバーブーダ
                                                                                                    </option>
                                                                                                    <option value="AR">
                                                                                                        +54 アルゼンチン
                                                                                                    </option>
                                                                                                    <option value="AM">
                                                                                                        +374 アルメニア
                                                                                                    </option>
                                                                                                    <option value="AW">
                                                                                                        +297 アルーバ
                                                                                                    </option>
                                                                                                    <option value="AT">
                                                                                                        +43 オーストリア
                                                                                                    </option>
                                                                                                    <option value="AZ">
                                                                                                        +994 アゼルバイジャン
                                                                                                    </option>
                                                                                                    <option value="BS">
                                                                                                        +1 242 バハマ
                                                                                                    </option>
                                                                                                    <option value="BH">
                                                                                                        +973 バーレーン
                                                                                                    </option>
                                                                                                    <option value="BD">
                                                                                                        +880 バングラデシュ
                                                                                                    </option>
                                                                                                    <option value="BB">
                                                                                                        +1 246 バルバドス
                                                                                                    </option>
                                                                                                    <option value="BY">
                                                                                                        +375 ベラルーシ
                                                                                                    </option>
                                                                                                    <option value="BE">
                                                                                                        +32 ベルギー
                                                                                                    </option>
                                                                                                    <option value="BZ">
                                                                                                        +501 ベーリーズ
                                                                                                    </option>
                                                                                                    <option value="BJ">
                                                                                                        +229 ベニン
                                                                                                    </option>
                                                                                                    <option value="BM">
                                                                                                        +1 441 バミューダ
                                                                                                    </option>
                                                                                                    <option value="BT">
                                                                                                        +975 ブータン
                                                                                                    </option>
                                                                                                    <option value="BA">
                                                                                                        +387
                                                                                                        ボスニア・ヘルツェゴビナ
                                                                                                    </option>
                                                                                                    <option value="BW">
                                                                                                        +267 ボツワナ
                                                                                                    </option>
                                                                                                    <option value="BR">
                                                                                                        +55 ブラジル
                                                                                                    </option>
                                                                                                    <option value="IO">
                                                                                                        +246 イギリス領インド洋地域
                                                                                                    </option>
                                                                                                    <option value="BG">
                                                                                                        +359 ブルガリア
                                                                                                    </option>
                                                                                                    <option value="BF">
                                                                                                        +226 ブルキナファソ
                                                                                                    </option>
                                                                                                    <option value="BI">
                                                                                                        +257 ブルンジ
                                                                                                    </option>
                                                                                                    <option value="KH">
                                                                                                        +855 カンボジア
                                                                                                    </option>
                                                                                                    <option value="CM">
                                                                                                        +237 カメルーン
                                                                                                    </option>
                                                                                                    <option value="CV">
                                                                                                        +238 カーボベルデ
                                                                                                    </option>
                                                                                                    <option value="KY">
                                                                                                        +1 345 ケイマン諸島
                                                                                                    </option>
                                                                                                    <option value="CF">
                                                                                                        +236 中央アフリカ共和国
                                                                                                    </option>
                                                                                                    <option value="TD">
                                                                                                        +235 チャド
                                                                                                    </option>
                                                                                                    <option value="CL">
                                                                                                        +56 チリ
                                                                                                    </option>
                                                                                                    <option value="CN">
                                                                                                        +86 中国
                                                                                                    </option>
                                                                                                    <option value="CX">
                                                                                                        +61 クリスマス島
                                                                                                    </option>
                                                                                                    <option value="CO">
                                                                                                        +57 コロンビア
                                                                                                    </option>
                                                                                                    <option value="KM">
                                                                                                        +269 コモロ
                                                                                                    </option>
                                                                                                    <option value="CG">
                                                                                                        +242 コンゴ共和国
                                                                                                    </option>
                                                                                                    <option value="CK">
                                                                                                        +682 クック諸島
                                                                                                    </option>
                                                                                                    <option value="CR">
                                                                                                        +506 コスタリカ
                                                                                                    </option>
                                                                                                    <option value="HR">
                                                                                                        +385 クロアチア
                                                                                                    </option>
                                                                                                    <option value="CU">
                                                                                                        +53 キューバ
                                                                                                    </option>
                                                                                                    <option value="CY">
                                                                                                        +357 キプロス
                                                                                                    </option>
                                                                                                    <option value="CZ">
                                                                                                        +420 チェコ共和国
                                                                                                    </option>
                                                                                                    <option value="DK">
                                                                                                        +45 デンマーク
                                                                                                    </option>
                                                                                                    <option value="DJ">
                                                                                                        +253 ジブチ
                                                                                                    </option>
                                                                                                    <option value="DM">
                                                                                                        +1 767 ドミニカ
                                                                                                    </option>
                                                                                                    <option value="DO">
                                                                                                        +1 849 ドミニカ共和国
                                                                                                    </option>
                                                                                                    <option value="EC">
                                                                                                        +593 エクアドル
                                                                                                    </option>
                                                                                                    <option value="EG">
                                                                                                        +20 エジプト
                                                                                                    </option>
                                                                                                    <option value="SV">
                                                                                                        +503 エルサルバドル
                                                                                                    </option>
                                                                                                    <option value="GQ">
                                                                                                        +240 赤道ギニア
                                                                                                    </option>
                                                                                                    <option value="ER">
                                                                                                        +291 エリトリア
                                                                                                    </option>
                                                                                                    <option value="EE">
                                                                                                        +372 エストニア
                                                                                                    </option>
                                                                                                    <option value="ET">
                                                                                                        +251 エチオピア
                                                                                                    </option>
                                                                                                    <option value="FO">
                                                                                                        +298 フェロー諸島
                                                                                                    </option>
                                                                                                    <option value="FJ">
                                                                                                        +679 フィジー
                                                                                                    </option>
                                                                                                    <option value="FI">
                                                                                                        +358 フィンランド
                                                                                                    </option>
                                                                                                    <option value="GF">
                                                                                                        +594 仏領ギアナ
                                                                                                    </option>
                                                                                                    <option value="PF">
                                                                                                        +689 フランス領ポリネシア
                                                                                                    </option>
                                                                                                    <option value="GA">
                                                                                                        +241 ガボン
                                                                                                    </option>
                                                                                                    <option value="GM">
                                                                                                        +220 ガンビア
                                                                                                    </option>
                                                                                                    <option value="GE">
                                                                                                        +995 ジョージア
                                                                                                    </option>
                                                                                                    <option value="DE">
                                                                                                        +49 ドイツ
                                                                                                    </option>
                                                                                                    <option value="GH">
                                                                                                        +233 ガーナ
                                                                                                    </option>
                                                                                                    <option value="GI">
                                                                                                        +350 ジブラルタル
                                                                                                    </option>
                                                                                                    <option value="GR">
                                                                                                        +30 ギリシャ
                                                                                                    </option>
                                                                                                    <option value="GL">
                                                                                                        +299 グリーンランド
                                                                                                    </option>
                                                                                                    <option value="GD">
                                                                                                        +1 473 グレナダ
                                                                                                    </option>
                                                                                                    <option value="GP">
                                                                                                        +590 グアドループ島
                                                                                                    </option>
                                                                                                    <option value="GU">
                                                                                                        +1 671 グアム
                                                                                                    </option>
                                                                                                    <option value="GT">
                                                                                                        +502 グアテマラ
                                                                                                    </option>
                                                                                                    <option value="GN">
                                                                                                        +224 ギニア
                                                                                                    </option>
                                                                                                    <option value="GW">
                                                                                                        +245 ギニアビサウ
                                                                                                    </option>
                                                                                                    <option value="GY">
                                                                                                        +592 ガイアナ
                                                                                                    </option>
                                                                                                    <option value="HT">
                                                                                                        +509 ハイチ
                                                                                                    </option>
                                                                                                    <option value="HN">
                                                                                                        +504 ホンジュラス
                                                                                                    </option>
                                                                                                    <option value="HU">
                                                                                                        +36 ハンガリー
                                                                                                    </option>
                                                                                                    <option value="IS">
                                                                                                        +354 アイスランド
                                                                                                    </option>
                                                                                                    <option value="IN">
                                                                                                        +91 インド
                                                                                                    </option>
                                                                                                    <option value="ID">
                                                                                                        +62 インドネシア
                                                                                                    </option>
                                                                                                    <option value="IQ">
                                                                                                        +964 イラク
                                                                                                    </option>
                                                                                                    <option value="IL">
                                                                                                        +972 イスラエル
                                                                                                    </option>
                                                                                                    <option value="IT">
                                                                                                        +39 イタリア
                                                                                                    </option>
                                                                                                    <option value="JM">
                                                                                                        +1 876 ジャマイカ
                                                                                                    </option>
                                                                                                    <option value="JO">
                                                                                                        +962 ヨルダン
                                                                                                    </option>
                                                                                                    <option value="KZ">
                                                                                                        +7 7 カザフスタン
                                                                                                    </option>
                                                                                                    <option value="KE">
                                                                                                        +254 ケニア
                                                                                                    </option>
                                                                                                    <option value="KI">
                                                                                                        +686 キリバス
                                                                                                    </option>
                                                                                                    <option value="KW">
                                                                                                        +965 クウェート
                                                                                                    </option>
                                                                                                    <option value="KG">
                                                                                                        +996 キルギスタン
                                                                                                    </option>
                                                                                                    <option value="LV">
                                                                                                        +371 ラトビア
                                                                                                    </option>
                                                                                                    <option value="LB">
                                                                                                        +961 レバノン
                                                                                                    </option>
                                                                                                    <option value="LS">
                                                                                                        +266 レソト
                                                                                                    </option>
                                                                                                    <option value="LR">
                                                                                                        +231 リベリア
                                                                                                    </option>
                                                                                                    <option value="LI">
                                                                                                        +423 リヒテンシュタイン
                                                                                                    </option>
                                                                                                    <option value="LT">
                                                                                                        +370 リトアニア
                                                                                                    </option>
                                                                                                    <option value="LU">
                                                                                                        +352 ルクセンブルグ
                                                                                                    </option>
                                                                                                    <option value="MG">
                                                                                                        +261 マダガスカル
                                                                                                    </option>
                                                                                                    <option value="MW">
                                                                                                        +265 マラウィ
                                                                                                    </option>
                                                                                                    <option value="MY">
                                                                                                        +60 マレーシア
                                                                                                    </option>
                                                                                                    <option value="MV">
                                                                                                        +960 モルディブ
                                                                                                    </option>
                                                                                                    <option value="ML">
                                                                                                        +223 マリ
                                                                                                    </option>
                                                                                                    <option value="MT">
                                                                                                        +356 マルタ
                                                                                                    </option>
                                                                                                    <option value="MH">
                                                                                                        +692 マーシャル諸島
                                                                                                    </option>
                                                                                                    <option value="MQ">
                                                                                                        +596 マルティニーク
                                                                                                    </option>
                                                                                                    <option value="MR">
                                                                                                        +222 モーリタニア
                                                                                                    </option>
                                                                                                    <option value="MU">
                                                                                                        +230 モーリシャス
                                                                                                    </option>
                                                                                                    <option value="YT">
                                                                                                        +262 マヨット島
                                                                                                    </option>
                                                                                                    <option value="MX">
                                                                                                        +52 メキシコ
                                                                                                    </option>
                                                                                                    <option value="MC">
                                                                                                        +377 モナコ
                                                                                                    </option>
                                                                                                    <option value="MN">
                                                                                                        +976 モンゴル
                                                                                                    </option>
                                                                                                    <option value="ME">
                                                                                                        +382 モンテネグロ
                                                                                                    </option>
                                                                                                    <option value="MS">
                                                                                                        +1 664 モントセラト
                                                                                                    </option>
                                                                                                    <option value="MA">
                                                                                                        +212 モロッコ
                                                                                                    </option>
                                                                                                    <option value="MM">
                                                                                                        +95 ミャンマー
                                                                                                    </option>
                                                                                                    <option value="NA">
                                                                                                        +264 ナミビア
                                                                                                    </option>
                                                                                                    <option value="NR">
                                                                                                        +674 ナウル
                                                                                                    </option>
                                                                                                    <option value="NP">
                                                                                                        +977 ネパール
                                                                                                    </option>
                                                                                                    <option value="NL">
                                                                                                        +31 オランダ
                                                                                                    </option>
                                                                                                    <option value="NC">
                                                                                                        +687 ニューカレドニア
                                                                                                    </option>
                                                                                                    <option value="NZ">
                                                                                                        +64 ニュージーランド
                                                                                                    </option>
                                                                                                    <option value="NI">
                                                                                                        +505 ニカラグア
                                                                                                    </option>
                                                                                                    <option value="NE">
                                                                                                        +227 ニジェール
                                                                                                    </option>
                                                                                                    <option value="NG">
                                                                                                        +234 ナイジェリア
                                                                                                    </option>
                                                                                                    <option value="NU">
                                                                                                        +683 ニウエ
                                                                                                    </option>
                                                                                                    <option value="NF">
                                                                                                        +672 ノーフォーク島
                                                                                                    </option>
                                                                                                    <option value="MP">
                                                                                                        +1 670 北マリアナ諸島連邦
                                                                                                    </option>
                                                                                                    <option value="NO">
                                                                                                        +47 ノルウェー
                                                                                                    </option>
                                                                                                    <option value="OM">
                                                                                                        +968 オマーン
                                                                                                    </option>
                                                                                                    <option value="PK">
                                                                                                        +92 パキスタン
                                                                                                    </option>
                                                                                                    <option value="PW">
                                                                                                        +680 パラオ
                                                                                                    </option>
                                                                                                    <option value="PA">
                                                                                                        +507 パナマ
                                                                                                    </option>
                                                                                                    <option value="PG">
                                                                                                        +675 パプアニューギニア
                                                                                                    </option>
                                                                                                    <option value="PY">
                                                                                                        +595 パラグアイ
                                                                                                    </option>
                                                                                                    <option value="PE">
                                                                                                        +51 ペルー
                                                                                                    </option>
                                                                                                    <option value="PH">
                                                                                                        +63 フィリピン
                                                                                                    </option>
                                                                                                    <option value="PL">
                                                                                                        +48 ポーランド
                                                                                                    </option>
                                                                                                    <option value="PT">
                                                                                                        +351 ポルトガル
                                                                                                    </option>
                                                                                                    <option value="PR">
                                                                                                        +1 939 プエルトリコ
                                                                                                    </option>
                                                                                                    <option value="QA">
                                                                                                        +974 カタール
                                                                                                    </option>
                                                                                                    <option value="RO">
                                                                                                        +40 ルーマニア
                                                                                                    </option>
                                                                                                    <option value="RW">
                                                                                                        +250 ルワンダ
                                                                                                    </option>
                                                                                                    <option value="WS">
                                                                                                        +685 サモア
                                                                                                    </option>
                                                                                                    <option value="SM">
                                                                                                        +378 サンマリノ
                                                                                                    </option>
                                                                                                    <option value="SA">
                                                                                                        +966 サウジアラビア
                                                                                                    </option>
                                                                                                    <option value="SN">
                                                                                                        +221 セネガル
                                                                                                    </option>
                                                                                                    <option value="RS">
                                                                                                        +381 セルビア
                                                                                                    </option>
                                                                                                    <option value="SC">
                                                                                                        +248 セーシェル
                                                                                                    </option>
                                                                                                    <option value="SL">
                                                                                                        +232 シエラレオネ
                                                                                                    </option>
                                                                                                    <option value="SG">
                                                                                                        +65 シンガポール
                                                                                                    </option>
                                                                                                    <option value="SK">
                                                                                                        +421 スロバキア
                                                                                                    </option>
                                                                                                    <option value="SI">
                                                                                                        +386 スロべニア
                                                                                                    </option>
                                                                                                    <option value="SB">
                                                                                                        +677 サロモン諸島
                                                                                                    </option>
                                                                                                    <option value="ZA">
                                                                                                        +27 南アフリカ
                                                                                                    </option>
                                                                                                    <option value="GS">
                                                                                                        +500 サウスジョージア
                                                                                                    </option>
                                                                                                    <option value="LK">
                                                                                                        +94 スリランカ
                                                                                                    </option>
                                                                                                    <option value="SD">
                                                                                                        +249 スーダン
                                                                                                    </option>
                                                                                                    <option value="SR">
                                                                                                        +597 スリナム
                                                                                                    </option>
                                                                                                    <option value="SZ">
                                                                                                        +268 スワジランド
                                                                                                    </option>
                                                                                                    <option value="SE">
                                                                                                        +46 スウェーデン
                                                                                                    </option>
                                                                                                    <option value="CH">
                                                                                                        +41 スイス
                                                                                                    </option>
                                                                                                    <option value="TJ">
                                                                                                        +992 タジキスタン
                                                                                                    </option>
                                                                                                    <option value="TH">
                                                                                                        +66 タイ
                                                                                                    </option>
                                                                                                    <option value="TG">
                                                                                                        +228 トーゴ
                                                                                                    </option>
                                                                                                    <option value="TK">
                                                                                                        +690 トケラウ諸島
                                                                                                    </option>
                                                                                                    <option value="TO">
                                                                                                        +676 トンガ
                                                                                                    </option>
                                                                                                    <option value="TT">
                                                                                                        +1 868
                                                                                                        トリニダード・トバゴ
                                                                                                    </option>
                                                                                                    <option value="TN">
                                                                                                        +216 チュニジア
                                                                                                    </option>
                                                                                                    <option value="TR">
                                                                                                        +90 トルコ
                                                                                                    </option>
                                                                                                    <option value="TM">
                                                                                                        +993 トルクメニスタン
                                                                                                    </option>
                                                                                                    <option value="TC">
                                                                                                        +1 649
                                                                                                        タークス・カイコス諸島
                                                                                                    </option>
                                                                                                    <option value="TV">
                                                                                                        +688 ツバル
                                                                                                    </option>
                                                                                                    <option value="UG">
                                                                                                        +256 ウガンダ
                                                                                                    </option>
                                                                                                    <option value="UA">
                                                                                                        +380 ウクライナ
                                                                                                    </option>
                                                                                                    <option value="AE">
                                                                                                        +971 アラブ首長国連邦
                                                                                                    </option>
                                                                                                    <option value="UY">
                                                                                                        +598 ウルグアイ
                                                                                                    </option>
                                                                                                    <option value="UZ">
                                                                                                        +998 ウズベキスタン
                                                                                                    </option>
                                                                                                    <option value="VU">
                                                                                                        +678 バヌアツ
                                                                                                    </option>
                                                                                                    <option value="WF">
                                                                                                        +681 ウォリス・フトゥナ諸島
                                                                                                    </option>
                                                                                                    <option value="YE">
                                                                                                        +967 イエメン
                                                                                                    </option>
                                                                                                    <option value="ZM">
                                                                                                        +260 ザンビア
                                                                                                    </option>
                                                                                                    <option value="ZW">
                                                                                                        +263 ジンバブエ
                                                                                                    </option>
                                                                                                    <option value="AX">
                                                                                                        +358 オーランド諸島
                                                                                                    </option>
                                                                                                    <option value="AQ">
                                                                                                        +672 南極
                                                                                                    </option>
                                                                                                    <option value="BO">
                                                                                                        +591 ボリビア
                                                                                                    </option>
                                                                                                    <option value="BN">
                                                                                                        +673 ブルネイ・ダルサラーム
                                                                                                    </option>
                                                                                                    <option value="CC">
                                                                                                        +61 ココス（キーリング）諸島
                                                                                                    </option>
                                                                                                    <option value="CD">
                                                                                                        +243 コンゴ民主共和国
                                                                                                    </option>
                                                                                                    <option value="CI">
                                                                                                        +225 コートジボワール
                                                                                                    </option>
                                                                                                    <option value="FK">
                                                                                                        +500
                                                                                                        フォークランド諸島（マルビナス）
                                                                                                    </option>
                                                                                                    <option value="GG">
                                                                                                        +44 ガーンジー
                                                                                                    </option>
                                                                                                    <option value="VA">
                                                                                                        +379 バチカン市国
                                                                                                    </option>
                                                                                                    <option value="HK">
                                                                                                        +852 香港
                                                                                                    </option>
                                                                                                    <option value="IR">
                                                                                                        +98 イラン
                                                                                                    </option>
                                                                                                    <option value="IM">
                                                                                                        +44 マン島
                                                                                                    </option>
                                                                                                    <option value="JE">
                                                                                                        +44 ジャージー島
                                                                                                    </option>
                                                                                                    <option value="KP">
                                                                                                        +850 北朝鮮
                                                                                                    </option>
                                                                                                    <option value="KR">
                                                                                                        +82 韓国
                                                                                                    </option>
                                                                                                    <option value="LA">
                                                                                                        +856 ラオス
                                                                                                    </option>
                                                                                                    <option value="LY">
                                                                                                        +218 リビア
                                                                                                    </option>
                                                                                                    <option value="MO">
                                                                                                        +853 マカオ
                                                                                                    </option>
                                                                                                    <option value="MK">
                                                                                                        +389 マケドニア
                                                                                                    </option>
                                                                                                    <option value="FM">
                                                                                                        +691 ミクロネシア
                                                                                                    </option>
                                                                                                    <option value="MD">
                                                                                                        +373 モルドバ
                                                                                                    </option>
                                                                                                    <option value="MZ">
                                                                                                        +258 モザンビーク
                                                                                                    </option>
                                                                                                    <option value="PS">
                                                                                                        +970 パレスチナ自治区
                                                                                                    </option>
                                                                                                    <option value="PN">
                                                                                                        +64 ピトケアン島
                                                                                                    </option>
                                                                                                    <option value="RE">
                                                                                                        +262 レユニオン
                                                                                                    </option>
                                                                                                    <option value="RU">
                                                                                                        +7 ロシア連邦
                                                                                                    </option>
                                                                                                    <option value="BL">
                                                                                                        +590 セントバーツ
                                                                                                    </option>
                                                                                                    <option value="SH">
                                                                                                        +290 セントヘレナ
                                                                                                    </option>
                                                                                                    <option value="KN">
                                                                                                        +1 869
                                                                                                        セントキッツ・ネビス
                                                                                                    </option>
                                                                                                    <option value="LC">
                                                                                                        +1 758 セントルシア
                                                                                                    </option>
                                                                                                    <option value="MF">
                                                                                                        +590 サン・マルタン
                                                                                                    </option>
                                                                                                    <option value="PM">
                                                                                                        +508
                                                                                                        サンピエールおよびミクロン
                                                                                                    </option>
                                                                                                    <option value="VC">
                                                                                                        +1 784
                                                                                                        セントビンセントおよびグレナディーン諸島
                                                                                                    </option>
                                                                                                    <option value="ST">
                                                                                                        +239
                                                                                                        サントメ・プリンシペ民主共和国
                                                                                                    </option>
                                                                                                    <option value="SO">
                                                                                                        +252 ソマリア
                                                                                                    </option>
                                                                                                    <option value="SJ">
                                                                                                        +47
                                                                                                        スヴァールバル諸島およびヤンマイエン島
                                                                                                    </option>
                                                                                                    <option value="SY">
                                                                                                        +963 シリアアラブ共和国
                                                                                                    </option>
                                                                                                    <option value="TW">
                                                                                                        +886 台湾
                                                                                                    </option>
                                                                                                    <option value="TZ">
                                                                                                        +255 タンザニア
                                                                                                    </option>
                                                                                                    <option value="TL">
                                                                                                        +670 東ティモール
                                                                                                    </option>
                                                                                                    <option value="VE">
                                                                                                        +58 ベネズエラ
                                                                                                    </option>
                                                                                                    <option value="VN">
                                                                                                        +84 ベトナム
                                                                                                    </option>
                                                                                                    <option value="VG">
                                                                                                        +1 284
                                                                                                        ヴァージン諸島（英領）
                                                                                                    </option>
                                                                                                    <option value="VI">
                                                                                                        +1 340
                                                                                                        ヴァージン諸島（米領）
                                                                                                    </option>
                                                                                                </select> <svg
                                                                                                    viewBox="0 0 24 24"
                                                                                                    class="📚19-6-0vCfSe 📚19-6-0vqrGe"
                                                                                                    style="--color: #000; --icon-size: 16px; --fill: #000;">
                                                                                                    <path
                                                                                                        fill-rule="evenodd"
                                                                                                        d="M5.842 8.013a1.03 1.03 0 00-.77.613 1.17 1.17 0 00.001.755c.061.166.201.312 3.143 3.259 1.693 1.697 3.136 3.125 3.206 3.174.277.193.624.235.953.115.174-.064.277-.163 3.334-3.22 3.019-3.019 3.157-3.161 3.218-3.328.249-.684-.218-1.377-.927-1.376a.967.967 0 00-.549.159c-.053.035-1.301 1.267-2.773 2.737L12 13.574l-2.722-2.718C6.723 8.305 6.545 8.133 6.39 8.078a1.036 1.036 0 00-.548-.065">
                                                                                                    </path>
                                                                                                </svg> <!---->
                                                                                            </div>
                                                                                            <!---->
                                                                                        </div>
                                                                                        <div id='phone-wrapper' data-v-01fd6ac8=""
                                                                                            class="input-wrapper">
                                                                                            <div data-v-01fd6ac8=""
                                                                                                class="📚19-6-0rIy1g">
                                                                                                <div
                                                                                                    class="📚19-6-0_FrL8 📚19-6-0_2TXJ">
                                                                                                    <input
                                                                                                        data-test-id="contact-phone-input"
                                                                                                        type="tel"
                                                                                                        name="phone"
                                                                                                        placeholder="電話番号"
                                                                                                        autocomplete="tel-national"
                                                                                                        class="📚19-6-0U4Dfn 📚19-6-0jZ_Vi"
                                                                                                        data-mask="###############"
                                                                                                        data-mask-inited="true"
                                                                                                        data-mask-raw-value=""
                                                                                                        oninput="this.value = this.value.replace(/[^0-9]/g, '');"
                                                                                                        maxlength="12">
                                                                                                    <span
                                                                                                        class="📚19-6-0swXoB 📚19-6-0Du2TA">
                                                                                                        <div data-v-01fd6ac8=""
                                                                                                            class="loyalty-icon">
                                                                                                            <svg data-v-01fd6ac8=""
                                                                                                                width="24"
                                                                                                                height="24"
                                                                                                                viewBox="0 0 24 24"
                                                                                                                fill="none"
                                                                                                                xmlns="http://www.w3.org/2000/svg"
                                                                                                                svg-inline=""
                                                                                                                role="presentation"
                                                                                                                focusable="false"
                                                                                                                tabindex="-1">
                                                                                                                <path
                                                                                                                    data-v-01fd6ac8=""
                                                                                                                    fill-rule="evenodd"
                                                                                                                    clip-rule="evenodd"
                                                                                                                    d="M12 2c-.165 0-.329.004-.492.012a1 1 0 01-.096-1.998C11.607.004 11.802 0 12 0c6.627 0 12 5.373 12 12s-5.373 12-12 12S0 18.627 0 12c0-.197.005-.393.014-.588a1 1 0 111.998.096C2.004 11.671 2 11.835 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10S17.523 2 12 2zm-3.37.582A1 1 0 007.956.699a11.93 11.93 0 00-1.088.451 1 1 0 00.856 1.807 9.93 9.93 0 01.906-.375zM5.285 4.59A1 1 0 003.94 3.11c-.29.263-.569.541-.832.832A1 1 0 004.59 5.285c.22-.243.452-.475.695-.695zM2.957 7.724a1 1 0 00-1.807-.856A11.93 11.93 0 00.7 7.956a1 1 0 001.883.674c.11-.31.236-.612.375-.906z"
                                                                                                                    fill="#cd2026">
                                                                                                                </path>
                                                                                                                <path
                                                                                                                    data-v-01fd6ac8=""
                                                                                                                    fill-rule="evenodd"
                                                                                                                    clip-rule="evenodd"
                                                                                                                    d="M12 5a1 1 0 01.825.435l1.915 2.794 3.25.958a1 1 0 01.509 1.569l-2.066 2.684.093 3.387a1 1 0 01-1.334.97L12 16.66l-3.192 1.135a1 1 0 01-1.334-.97l.093-3.386L5.5 10.756a1 1 0 01.51-1.57l3.25-.957 1.914-2.794A1 1 0 0112 5zm0 2.769L10.71 9.653a1 1 0 01-.542.394l-2.191.646 1.393 1.81a1 1 0 01.207.637l-.063 2.283 2.152-.765a1 1 0 01.67 0l2.152.765-.063-2.283a1 1 0 01.207-.637l1.393-1.81-2.19-.646a1 1 0 01-.543-.394l-1.29-1.884z"
                                                                                                                    fill="#cd2026">
                                                                                                                </path>
                                                                                                            </svg>
                                                                                                        </div>
                                                                                                    </span>
                                                                                                </div>
                                                                                                
                                                                                                <!---->
                                                                                            </div>
                                                                                            
                                                                                        </div>
                                                                                    </div> <!---->
                                                                                    <div id="phone-form-alart" class="📚19-6-0ill5_ hidden">
                                                                                        <div class="📚19-6-0Ok3dF"><svg viewBox="0 0 24 24" class="📚19-6-0vCfSe 📚19-6-0Eo92s" style="--color: #cd2026; --icon-size: 16px; --fill: #cd2026;"><path fill-rule="evenodd" d="M11.229 1.023A11.026 11.026 0 007.08 2.16C3.999 3.705 1.806 6.612 1.186 9.975c-.136.733-.177 1.207-.177 2.025 0 .818.041 1.292.177 2.025a11.072 11.072 0 002.343 4.996 14.405 14.405 0 001.481 1.474c2.423 1.975 5.473 2.83 8.548 2.396a10.484 10.484 0 003.287-1.021 10.249 10.249 0 002.927-2.098 10.347 10.347 0 002.054-2.837c.803-1.594 1.165-3.127 1.165-4.935 0-1.808-.362-3.341-1.165-4.935a10.92 10.92 0 00-4.876-4.888 10.95 10.95 0 00-5.721-1.154m.613 6c-.31.048-.6.263-.743.552l-.074.15-.008 2.224c-.008 2.216-.008 2.225.056 2.4.137.37.528.641.927.641s.79-.271.927-.641c.064-.175.064-.184.056-2.4l-.008-2.224-.074-.15a1.012 1.012 0 00-1.059-.552m-.097 8.017c-.316.106-.532.289-.656.556-.096.208-.09.623.011.829.398.81 1.608.719 1.862-.14a1.266 1.266 0 00-.023-.634c-.071-.198-.299-.447-.501-.546-.194-.095-.513-.125-.693-.065"></path></svg></div>
                                                                                         <div>
                                                                                            <div id="phone-form-alart2" data-v-72fe5709="" class="message-label" style="color: rgb(200, 0, 0);margin-top:2px">
                                                                                        正しい電話番号を入力してください
                                                                                      </div></div></div>
                                                                                </div>
                                                                                
                                                                                <div data-v-72fe5709=""
                                                                                    data-v-437e4982=""
                                                                                    class="inline-message">
                                                                                    <div id='mail-wrapper' data-v-437e4982=""
                                                                                        class="📚19-6-0rIy1g"
                                                                                        data-v-72fe5709="">
                                                                                        <div
                                                                                            class="📚19-6-0_FrL8 📚19-6-0_2TXJ">
                                                                                            <input
                                                                                                data-test-id="contact-email-input"
                                                                                                name="email"
                                                                                                type="email"
                                                                                                autocomplete="email"
                                                                                                data-dd-action-name="Contact Form - Email"
                                                                                                placeholder="注文書/レシート受取用メールアドレス "
                                                                                                class="📚19-6-0U4Dfn 📚19-6-0jZ_Vi">
                                                                                            <!----> <!---->
                                                                                        </div>
                                                                                        <!---->
                                                                                    </div> <!---->
                                                                                    <div id="mail-form-alart" class="📚19-6-0ill5_ hidden">
                                                                                        <div class="📚19-6-0Ok3dF"><svg viewBox="0 0 24 24" class="📚19-6-0vCfSe 📚19-6-0Eo92s" style="--color: #cd2026; --icon-size: 16px; --fill: #cd2026;"><path fill-rule="evenodd" d="M11.229 1.023A11.026 11.026 0 007.08 2.16C3.999 3.705 1.806 6.612 1.186 9.975c-.136.733-.177 1.207-.177 2.025 0 .818.041 1.292.177 2.025a11.072 11.072 0 002.343 4.996 14.405 14.405 0 001.481 1.474c2.423 1.975 5.473 2.83 8.548 2.396a10.484 10.484 0 003.287-1.021 10.249 10.249 0 002.927-2.098 10.347 10.347 0 002.054-2.837c.803-1.594 1.165-3.127 1.165-4.935 0-1.808-.362-3.341-1.165-4.935a10.92 10.92 0 00-4.876-4.888 10.95 10.95 0 00-5.721-1.154m.613 6c-.31.048-.6.263-.743.552l-.074.15-.008 2.224c-.008 2.216-.008 2.225.056 2.4.137.37.528.641.927.641s.79-.271.927-.641c.064-.175.064-.184.056-2.4l-.008-2.224-.074-.15a1.012 1.012 0 00-1.059-.552m-.097 8.017c-.316.106-.532.289-.656.556-.096.208-.09.623.011.829.398.81 1.608.719 1.862-.14a1.266 1.266 0 00-.023-.634c-.071-.198-.299-.447-.501-.546-.194-.095-.513-.125-.693-.065"></path></svg></div>
                                                                                         <div>
                                                                                            <div id="mail-form-alart2" data-v-72fe5709="" class="message-label" style="color: rgb(200, 0, 0);">
                                                                                            正しいメールアドレスを入力してください
                                                                                          </div></div></div>
                                                                                </div>
                                                                                <div data-v-72fe5709=""
                                                                                    data-v-001be8ac=""
                                                                                    data-v-437e4982=""
                                                                                    class="inline-message"
                                                                                    data-dd-action-name="Contact Form - Customer Name">
                                                                                    <div data-v-001be8ac=""
                                                                                        data-v-72fe5709=""
                                                                                        class="name-inputs-wrapper">
                                                                                        <div data-v-72fe5709=""
                                                                                            data-v-001be8ac=""
                                                                                            class="inline-message-name inline-message last">
                                                                                            <div id='firstname-wrapper' data-v-001be8ac=""
                                                                                                class="📚19-6-0rIy1g last"
                                                                                                data-v-72fe5709="">
                                                                                                <div
                                                                                                    class="📚19-6-0_FrL8 📚19-6-0_2TXJ">
                                                                                                    <input
                                                                                                        data-test-id="contact-first-name-input"
                                                                                                        type="text"
                                                                                                        name="firstName"
                                                                                                        autocomplete="given-name"
                                                                                                        placeholder="名"
                                                                                                        class="📚19-6-0U4Dfn 📚19-6-0jZ_Vi">
                                                                                                    <!----> <!---->
                                                                                                </div> <!---->
                                                                                            </div> <!---->
                                                                                        </div>
                                                                                        <div data-v-72fe5709=""
                                                                                            data-v-001be8ac=""
                                                                                            class="inline-message-name inline-message first">
                                                                                            <div id='lastname-wrapper' data-v-001be8ac=""
                                                                                                class="📚19-6-0rIy1g first"
                                                                                                data-v-72fe5709="">
                                                                                                <div
                                                                                                    class="📚19-6-0_FrL8 📚19-6-0_2TXJ">
                                                                                                    <input
                                                                                                        data-test-id="contact-last-name-input"
                                                                                                        type="text"
                                                                                                        name="lastName"
                                                                                                        autocomplete="family-name"
                                                                                                        placeholder="姓"
                                                                                                        class="📚19-6-0U4Dfn 📚19-6-0jZ_Vi">
                                                                                                    <!----> <!---->
                                                                                                </div> <!---->
                                                                                            </div> <!---->
                                                                                        </div>
                                                                                    </div> <!---->
                                                                                </div> <!---->
                                                                                <div id="name-form-alart" class="📚19-6-0ill5_ hidden">
                                                                                    <div class="📚19-6-0Ok3dF"><svg viewBox="0 0 24 24" class="📚19-6-0vCfSe 📚19-6-0Eo92s" style="--color: #cd2026; --icon-size: 16px; --fill: #cd2026;"><path fill-rule="evenodd" d="M11.229 1.023A11.026 11.026 0 007.08 2.16C3.999 3.705 1.806 6.612 1.186 9.975c-.136.733-.177 1.207-.177 2.025 0 .818.041 1.292.177 2.025a11.072 11.072 0 002.343 4.996 14.405 14.405 0 001.481 1.474c2.423 1.975 5.473 2.83 8.548 2.396a10.484 10.484 0 003.287-1.021 10.249 10.249 0 002.927-2.098 10.347 10.347 0 002.054-2.837c.803-1.594 1.165-3.127 1.165-4.935 0-1.808-.362-3.341-1.165-4.935a10.92 10.92 0 00-4.876-4.888 10.95 10.95 0 00-5.721-1.154m.613 6c-.31.048-.6.263-.743.552l-.074.15-.008 2.224c-.008 2.216-.008 2.225.056 2.4.137.37.528.641.927.641s.79-.271.927-.641c.064-.175.064-.184.056-2.4l-.008-2.224-.074-.15a1.012 1.012 0 00-1.059-.552m-.097 8.017c-.316.106-.532.289-.656.556-.096.208-.09.623.011.829.398.81 1.608.719 1.862-.14a1.266 1.266 0 00-.023-.634c-.071-.198-.299-.447-.501-.546-.194-.095-.513-.125-.693-.065"></path></svg></div>
                                                                                     <div>
                                                                                        <div id="name-form-alart2" data-v-72fe5709="" class="message-label" style="color: rgb(200, 0, 0);">
                                                                                    氏名を入力してください
                                                                                  </div>
                                                                                </div>
                                                                            </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div> <!---->
                                                            </div> <!---->
                                                        </div> <!---->
                                                        <div data-v-b0bee338=""
                                                            class="itemized-link-workflow-divider 📚19-6-0_q2yX"
                                                            style="--divider-color: #d3d3d3; --divider-size: 1px;">
                                                        </div>
                                                        <div data-v-2353fd64="" data-v-b0bee338="">
                                                            <div data-v-4eb42e5e="" data-v-2353fd64=""
                                                                class="checkout-section-title-container">
                                                                <h2 data-v-4eb42e5e=""
                                                                    class="checkout-section-title 📚19-6-0uGevg 📚19-6-0MXP4r"
                                                                    style="--mobile-base-font-size: 16; --mobile-font-size-scale: 1.17; font-weight: 600; color: rgb(0, 0, 0);">
                                                                    支払い
                                                                    <svg data-v-2353fd64="" width="16" height="16"
                                                                        viewBox="0 0 16 16" fill="none"
                                                                        xmlns="http://www.w3.org/2000/svg" svg-inline=""
                                                                        role="presentation" focusable="false"
                                                                        tabindex="-1" class="payment-lock-icon">
                                                                        <path data-v-2353fd64="" fill-rule="evenodd"
                                                                            clip-rule="evenodd"
                                                                            d="M8 2a3 3 0 00-3 3v1H3.625C3.28 6 3 6.326 3 6.727v6.546c0 .401.28.727.625.727h8.75c.345 0 .625-.326.625-.727V6.727c0-.401-.28-.727-.625-.727H11V5a3 3 0 00-3-3zm1 4V5a1 1 0 00-2 0v1h2z"
                                                                            fill="#000" fill-opacity=".3"></path>
                                                                    </svg>
                                                                </h2>
                                                                <h2 data-v-4eb42e5e=""
                                                                    class="checkout-section-subtitle 📚19-6-0uGevg 📚19-6-0MXP4r"
                                                                    style="--mobile-base-font-size: 16; --mobile-font-size-scale: 1.17; font-weight: 600; color: rgb(0, 0, 0);">
                                                                    すべての処理は安全かつ暗号化されて行われます
                                                                </h2>
                                                            </div> <!---->
                                                            <div data-v-41aaaf0c="" data-v-2353fd64=""><!----> <!---->
                                                                <div data-v-18401af1="" data-v-41aaaf0c="">
                                                                    <div data-v-93e94fa6="" data-v-7a0b946e=""
                                                                        data-v-18401af1=""
                                                                        class="radio-box is-selected"><label
                                                                            data-v-93e94fa6="" for="squareCC"
                                                                            class="radio-box-label"><input
                                                                                data-v-93e94fa6="" id="squareCC"
                                                                                type="radio" tabindex="-1"
                                                                                name="payment-selector"
                                                                                class="radio-box-input"
                                                                                value="squareCC"> <!---->
                                                                            <div data-v-93e94fa6=""
                                                                                class="radio-box-content">
                                                                                <div data-v-7a0b946e=""
                                                                                    data-v-93e94fa6=""
                                                                                    class="payment-option-container-content">
                                                                                    <div data-v-7a0b946e=""
                                                                                        data-v-93e94fa6=""
                                                                                        class="payment-option-container-labels">
                                                                                        <div data-v-7a0b946e=""
                                                                                            data-v-93e94fa6=""
                                                                                            class="payment-option-container-label is-selected">
                                                                                            クレジットカード
                                                                                        </div> <!---->
                                                                                    </div>
                                                                                    <div data-v-7a0b946e=""
                                                                                        data-v-93e94fa6=""
                                                                                        class="payment-option-container-icon">
                                                                                        <svg data-v-18401af1=""
                                                                                            xmlns="http://www.w3.org/2000/svg"
                                                                                            width="16" height="16"
                                                                                            viewBox="0 0 16 16"
                                                                                            version="1.1"
                                                                                            class="square-cc-payment-option-card-icon"
                                                                                            data-v-93e94fa6="">
                                                                                            <path
                                                                                                d="M 1.305 2.012 C 0.817 2.077, 0.388 2.379, 0.169 2.814 C 0.016 3.117, 0 3.244, -0 4.164 L -0 5.013 8.008 5.006 L 16.015 4.998 16.023 4.143 C 16.028 3.644, 16.020 3.262, 16.003 3.227 C 15.987 3.194, 15.952 3.097, 15.925 3.011 C 15.867 2.827, 15.689 2.545, 15.546 2.412 C 15.393 2.269, 15.167 2.137, 14.949 2.063 L 14.754 1.996 8.120 1.992 C 4.471 1.990, 1.405 1.999, 1.305 2.012 M 0.013 4.143 C 0.013 4.630, 0.017 4.829, 0.022 4.585 C 0.027 4.342, 0.027 3.943, 0.022 3.700 C 0.017 3.456, 0.013 3.656, 0.013 4.143 M 0 9.854 C 0 12.534, 0.003 12.727, 0.055 12.912 C 0.201 13.438, 0.636 13.847, 1.185 13.975 C 1.354 14.014, 2.215 14.019, 8.096 14.012 L 14.814 14.004 14.992 13.936 C 15.483 13.749, 15.831 13.365, 15.981 12.843 C 16.025 12.692, 16.030 12.368, 16.030 9.827 L 16.030 6.979 8.015 6.987 L -0 6.995 0 9.854 M 0.014 9.876 C 0.014 11.469, 0.018 12.121, 0.023 11.325 C 0.027 10.528, 0.027 9.224, 0.023 8.428 C 0.018 7.631, 0.014 8.283, 0.014 9.876"
                                                                                                fill-rule="evenodd">
                                                                                            </path>
                                                                                        </svg>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </label>
                                                                        <div data-v-93e94fa6=""
                                                                            class="radio-box-expanded-content">
                                                                            <div data-v-18401af1="" data-v-93e94fa6=""
                                                                                class="credit-card-elements">
                                                                                <form id="payment-form">
                                                                                    <div id="card-container"></div>
                                                                                </form>
                                                                                <div id="payment-status-container">
                                                                                </div>
                                                                                <!---->

                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                    <div data-v-18401af1=""
                                                                        class="square-credit-card-payment-option-checkbox-container">
                                                                        <!---->
                                                                    </div>
                                                                </div> <!----> <!----> <!----> <!---->
                                                            </div> <!---->
                                                        </div> <!---->
                                                        <div data-v-b0bee338=""
                                                            class="itemized-link-workflow-divider 📚19-6-0_q2yX"
                                                            style="--divider-color: #d3d3d3; --divider-size: 1px;">
                                                        </div> <!---->
                                                        <div data-v-6cfa5227="" data-v-b0bee338=""
                                                            data-test-id="place-order-button"><!----> <button
                                                                id="card-button"
                                                                data-v-6cfa5227="" type="button" label="注文する"
                                                                sublabel=¥<?php echo $money ?> data-test-place-order-button=""
                                                                class="checkout-btn place-order-button 📚19-6-0vQBWk 📚19-6-0wcHKQ 📚19-6-0S6z9M 📚19-6-0UM3O1 📚19-6-0_N8aS 📚19-6-0vaDLi"
                                                                data-dd-action-name="place-order-button"
                                                                style="--color-main: #006AFF; --color-contrast: #ffffff; --color-hover: #2982ff; --color-active: #529aff; --color-focus: #006aff4d;"><!---->
                                                                <span class="📚19-6-0DK0_A 📚19-6-0O_pqx"><span
                                                                        data-v-6cfa5227=""
                                                                        data-test-place-order-label="">
                                                                        支払い
                                                                    </span></span> <span
                                                                    class="📚19-6-0djO_J 📚19-6-0O_pqx"><span
                                                                        data-v-6cfa5227=""
                                                                        data-test-place-order-sublabel="">
                                                                        ¥<?php echo $money ?> 月ごと
                                                                    </span></span></button></div>
                                                        <div data-v-b0bee338="" data-test-checkout-legal-notice=""
                                                            class="checkout-legal-notice">購読までに、Square Payの<a
                                                                target="_blank"
                                                                href="https://squareup.com/jp/ja/legal/general/square-pay-tos">利用規約</a>と<a
                                                                target="_blank"
                                                                href="https://squareup.com/us/en/legal/general/privacy">個人情報保護方針に関するお知らせ</a>に同意してください。サブスクリプションは月ごと
                                                            自動的に更新されます。解約はいつでも可能です。詳細については、<a
                                                                target="_blank"
                                                                href="https://squareup.com/help/jp/ja/article/6839-subscription-payments-with-square-online-checkout-links">Square
                                                                オンラインチェックアウトリンクを利用してサブスクリプションのお支払いを受け付ける</a>をご確認ください。支払い情報は保存され次回の支払いに使用されます。
                                                        </div> <!---->
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div> <!---->
                                </div>
                                <div class="📚19-6-0_MzTS"><!----> <!----> <!----></div>
                                <div class="📚19-6-0_4EhS"><!----> <!----></div>
                                <div>
                                    <div id="popover-portal-1" class="📚19-6-0MBxkh"></div>
                                </div>
                                <div id="square-pay"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div data-v-41298cea="" data-v-586c949c="" class="wrapper"><svg data-v-23ba9144="" data-v-41298cea=""
                        width="24" height="24" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                        class="sqlogo">
                        <path data-v-23ba9144="" fill-rule="evenodd" clip-rule="evenodd"
                            d="M.5 4.545c0-.703 0-1.055.047-1.35A3.788 3.788 0 0 1 3.695.047C3.99 0 4.342 0 5.045 0h10.91c.703 0 1.055 0 1.35.047a3.788 3.788 0 0 1 3.148 3.148c.047.295.047.647.047 1.35v10.91c0 .703 0 1.055-.047 1.35a3.788 3.788 0 0 1-3.148 3.148c-.295.047-.647.047-1.35.047H5.044c-.703 0-1.055 0-1.35-.047a3.788 3.788 0 0 1-3.148-3.148C.5 16.51.5 16.158.5 15.455V4.544Zm4 .532C4.5 4.482 4.982 4 5.577 4h9.847c.594 0 1.076.482 1.076 1.077v9.846c0 .595-.482 1.077-1.076 1.077H5.577A1.077 1.077 0 0 1 4.5 14.923V5.077Zm3.305 2.65c-.032.099-.032.221-.032.466v3.614c0 .245 0 .367.032.466.065.2.222.357.422.422.099.032.221.032.466.032h3.614c.245 0 .367 0 .466-.032a.657.657 0 0 0 .422-.422c.032-.099.032-.221.032-.466V8.193c0-.245 0-.367-.032-.466a.657.657 0 0 0-.422-.422c-.099-.032-.221-.032-.466-.032H8.693c-.245 0-.367 0-.466.032a.657.657 0 0 0-.422.422Z"
                            fill="#000"></path>
                    </svg>
                    <p data-v-41298cea="" class="text">
                        Squareで安全に支払う
                    </p>
                </div>
            </div>
        </div> <!---->
    </div>

</div>

<meta charset="utf-8">
<meta http-equiv="X-UA-Compatible" content="IE=edge">



<title>identity</title>

<style>
    html,
    body,
    main {
        /*
           * Reset Styles
           */
        padding: 0;
        margin: 0;
        width: 100%;
        /*
           * Hack for not zoom on input fields
           * https://stackoverflow.com/a/28489465
           */
        -webkit-text-size-adjust: none;
    }
</style>


<meta name="robots" content="noindex">


<meta name="description" content="">
<meta property="og:url"
    content="https://checkout.square.site/merchant/MLPD4SSFVQ9T1/location/LWEA62NZ2M2KF/order/2taPzBidaA6dDQFAKoxdqn53FHNZY">

<meta property="og:title" content="identity">
<meta property="og:description" content="">
<meta property="og:image" content="https://cdn3.editmysite.com/app/checkout/static/checkout-link-social-facebook.png">

<meta name="twitter:card" content="summary">
<meta property="twitter:image"
    content="https://cdn3.editmysite.com/app/checkout/static/checkout-link-social-twitter.png">

<script async="" src="//cdn2.editmysite.com/js/wsnbn/snowday262.js"></script>
<script type="text/javascript">
    window.SENTRY = {
        dsn: 'https://8ce2a7b5bf1f478abe3434882e92a849@o160250.ingest.sentry.io/5930781',
        env: 'production',
        release: 'SOC:4d6b6d0bcf40a821afdafead80a0e15b283afdcb',
    };

    window.DATADOG_SQ = {
        APPLICATION_ID: '416fc28b-6e6e-42f0-8c7a-2522cf0c1281',
        CLIENT_TOKEN: 'pubc3a229422065a6650c92b7079f063a88',
        SAMPLE_RATE: 100,
        SESSION_REPLAY_SAMPLE_RATE: '100',
    };

    window.SNOWPLOW = {
        PUBLISHED_SITE_TRACKING_COLLECTOR_HOST_NAME: 'ec.editmysite.com',
        PUBLISHED_SITE_TRACKING_LIBRARY: 'cdn2.editmysite.com/js/wsnbn/snowday262.js',
        PUBLISHED_SITE_TRACKING_FUNCTION_NAME: 'snowday',
        PUBLISHED_SITE_TRACKING_APP_ID: '_wn',
    }

    window.bootstrap = { "checkoutTitle": "identity", "sellerLogoUrl": null, "languageCode": "ja_JP", "localeString": "ja", "locationId": "LWEA62NZ2M2KF", "trackingId": "cart:MLPD4SSFVQ9T1:2taPzBidaA6dDQFAKoxdqn53FHNZY:2taPzBidaA6dDQFAKoxdqn53FHNZY", "trackingAffiliation": "soc_cart.checkout", "checkoutButtonColor": "#006AFF", "checkoutButtonShape": "rounded", "checkoutPlatformToken": "MLPD4SSFVQ9T1|LWEA62NZ2M2KF|2taPzBidaA6dDQFAKoxdqn53FHNZY|HYKDR6HSCFFXFHMT7CKKRLWA", "allowNote": false, "orderIsOpen": true, "orderIsCheckoutAPI": true, "orderIsSubscriptionTemplate": false, "userId": "MLPD4SSFVQ9T1", "siteId": "2taPzBidaA6dDQFAKoxdqn53FHNZY", "orderVisited": true, "redirectUrl": null, "merchantId": "MLPD4SSFVQ9T1", "storeIsAcceptingPayments": true, "loyaltyEnabled": false, "workflow": null };
</script>

<script type="text/javascript" src="https://cdn3.editmysite.com/app/checkout/assets/checkout/js/system.js"></script>
<script type="systemjs-importmap"
    src="https://cdn3.editmysite.com/app/checkout/assets/checkout/imports.en.4f8b80b6931fe355.js"></script>
<script type="systemjs-importmap"
    src="https://cdn3.editmysite.com/app/checkout/assets/checkout/locale-imports-map.ad602b7ad918911c.json"></script>
<link rel="stylesheet" type="text/css"
    href="https://cdn3.editmysite.com/app/checkout/assets/checkout/css/wcko.31d6cfe0d16ae931b73c.css">
<link rel="stylesheet" type="text/css"
    href="https://cdn3.editmysite.com/app/checkout/assets/checkout-links/css/vendors.d3ceb0e1467e4b5b92d6.css">
<link rel="stylesheet" type="text/css"
    href="https://cdn3.editmysite.com/app/checkout/assets/checkout-links/css/main.e67517df6f74662ea903.css">
<script type="text/javascript" src="//cdn2.editmysite.com/javascript/buyer-analytics-0.13.0.js"></script>
<link rel="stylesheet" type="text/css"
    href="https://cdn3.editmysite.com/app/checkout/assets/checkout/css/composite-root.be6077bc5dd36c6cdfee.css">
<link rel="stylesheet" type="text/css"
    href="https://cdn3.editmysite.com/app/checkout/assets/checkout/css/4111.df27db5f8b9a6699ad70.css">
<link rel="stylesheet" type="text/css"
    href="https://cdn3.editmysite.com/app/checkout/assets/checkout/css/1073.5d0930b1faa40da6d55d.css">
<link rel="stylesheet" type="text/css"
    href="https://cdn3.editmysite.com/app/checkout/assets/checkout/css/order-link-workflow.84dbc95e9cce4ead4209.css">
<link href="https://web.squarecdn.com/1.56.0/square-threeds-modal.css" rel="stylesheet" type="text/css"
    id="sq-threeds-modal-styles">
<link href="https://web.squarecdn.com/1.56.0/card-wrapper.css" rel="stylesheet" type="text/css"
    id="sq-single-card-styles">
<style id="sq-single-card-custom-styles-f4e04a06-1b02-26ec-966b-9af9721b4398">
    #single-card-wrapper-f4e04a06-1b02-26ec-966b-9af9721b4398.sq-card-wrapper .sq-card-iframe-container {
        border-radius: 4px;
        border-width: 0px;
        width: calc(100% - (0px + 0px));
        background-color: #f1f1f1;
    }

    #single-card-wrapper-f4e04a06-1b02-26ec-966b-9af9721b4398 .sq-card-iframe-container::before {
        border-radius: 4px;
    }

    #single-card-wrapper-f4e04a06-1b02-26ec-966b-9af9721b4398.sq-card-wrapper .sq-card-component {
        border-radius: 4px;
    }

    #single-card-wrapper-f4e04a06-1b02-26ec-966b-9af9721b4398.sq-error .sq-card-iframe-container::before {
        top: 0px;
        right: 0px;
        bottom: 0px;
        left: 0px;
    }

    #single-card-wrapper-f4e04a06-1b02-26ec-966b-9af9721b4398.sq-focus .sq-card-iframe-container::before {
        top: 0px;
        right: 0px;
        bottom: 0px;
        left: 0px;
        border-color: #707070;
    }

    #single-card-wrapper-f4e04a06-1b02-26ec-966b-9af9721b4398.sq-card-wrapper.sq-focus .sq-card-iframe-container {
        border-color: #707070;
    }
</style>