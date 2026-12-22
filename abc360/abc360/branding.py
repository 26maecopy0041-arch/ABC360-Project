"""ABC 360 site branding defaults."""

import frappe

BRAND_NAME = "ABC 360"
BRAND_LOGO = "/assets/abc360/images/abc360-logo.png"
BRAND_FAVICON = BRAND_LOGO


def apply_branding() -> None:
	"""Apply ABC 360 naming and logo to the current Frappe site."""
	frappe.db.set_single_value("System Settings", "app_name", BRAND_NAME)
	frappe.db.set_single_value("Website Settings", "app_name", BRAND_NAME)
	frappe.db.set_single_value("Website Settings", "app_logo", BRAND_LOGO)
	frappe.db.set_single_value("Website Settings", "favicon", BRAND_FAVICON)
	frappe.db.set_single_value("Website Settings", "splash_image", BRAND_LOGO)
	frappe.db.set_single_value("Navbar Settings", "app_logo", BRAND_LOGO)

	# Keep internal workspace names intact because they are used by routes,
	# while replacing the labels users see in the Desk workspace picker.
	for old_title, new_title in (
		("ERPNext Integrations", f"{BRAND_NAME} Integrations"),
		("ERPNext Settings", f"{BRAND_NAME} Settings"),
	):
		if frappe.db.exists("Workspace", old_title):
			frappe.db.set_value(
				"Workspace", old_title, {"title": new_title, "label": new_title}, update_modified=False
			)
	frappe.db.commit()
	frappe.clear_cache()
