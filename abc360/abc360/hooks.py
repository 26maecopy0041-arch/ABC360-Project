app_name = "abc360"
app_title = "ABC 360"
app_publisher = "ABC Interiors"
app_description = "ABC 360 business operations platform for ABC Interiors"
app_logo_url = "/assets/abc360/images/abc360-logo.png"
app_icon = "octicon octicon-briefcase"
app_color = "blue"
app_include_css = ["/assets/abc360/css/branding-theme-v2.css"]
app_include_css.append("/assets/abc360/css/assistant.css?v=3")
app_include_js = ["/assets/abc360/js/assistant_widget.js?v=7"]
web_include_css = ["/assets/abc360/css/branding-theme-v2.css"]
after_install = "abc360.branding.apply_branding"
page_js = {"abc360-assistant": "abc360/page/abc360_assistant/abc360_assistant.js"}

# Keep license metadata unset until ABC confirms the custom app's licensing policy.
required_apps = ["erpnext"]
