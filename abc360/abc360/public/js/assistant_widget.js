(() => {
	if (!window.frappe || window.abc360_assistant_widget_loaded === 7) return;
	window.abc360_assistant_widget_loaded = 7;
	$(".abc360-assistant-launcher, .abc360-assistant-popout, .abc360-home-assistant-card").remove();

	const historyKey = `abc360-assistant-widget:${frappe.session.user}`;
	let history = [];
	let busy = false;
	try { history = JSON.parse(localStorage.getItem(historyKey) || "[]"); } catch { history = []; }

	const launcher = $(`<button class="abc360-assistant-launcher" type="button" aria-label="Open ABC 360 Assistant"><i class="fa fa-commenting"></i><span>Ask ABC 360</span></button>`).appendTo("body");
	const panel = $(`
		<section class="abc360-assistant-popout" aria-label="ABC 360 Assistant" aria-hidden="true">
			<div class="abc360-assistant-popout-header"><div><strong>ABC 360 Assistant</strong><small>ERP help and business tasks</small></div>
				<div class="abc360-assistant-popout-actions"><a class="btn btn-default btn-xs" href="/app/abc360-assistant" title="Open full assistant"><i class="fa fa-expand"></i></a><button class="btn btn-default btn-xs abc360-assistant-close" aria-label="Close assistant"><i class="fa fa-times"></i></button></div>
			</div>
			<div class="abc360-assistant-popout-key"></div>
			<div class="abc360-assistant-popout-messages" aria-live="polite">
				<div class="abc360-assistant-welcome"><span class="abc360-assistant-welcome-icon"><i class="fa fa-commenting"></i></span><strong>How can I help?</strong><p>Ask about your ERP records or tell me what you want to prepare.</p></div>
			</div>
			<form class="abc360-assistant-popout-compose"><textarea rows="2" placeholder="Ask ABC 360…" aria-label="Message"></textarea><button class="btn btn-primary" type="submit" aria-label="Send message" title="Send"><i class="fa fa-paper-plane"></i></button></form>
			<footer>Follows your ERP permissions. Submittable documents stay drafts; it cannot submit, approve, delete, or pay.</footer>
		</section>
	`).appendTo("body");
	const messages = panel.find(".abc360-assistant-popout-messages");
	const composer = panel.find("textarea");
	history.forEach((item) => addMessage(item.role, item.content));

	function addMessage(role, text) {
		messages.find(".abc360-assistant-welcome").remove();
		const line = $(`<div class="abc360-assistant-popout-message ${role}"></div>`).text(text);
		messages.append(line);
		messages.scrollTop(messages[0].scrollHeight);
	}

	function saveHistory() {
		if (history.length > 40) history = history.slice(-40);
		localStorage.setItem(historyKey, JSON.stringify(history));
	}

	function connectKey() {
		const dialog = new frappe.ui.Dialog({
			title: __("Connect an OpenAI API key"),
			fields: [
				{fieldtype: "HTML", options: `<p>Saved encrypted for your ABC360 user. The key is checked when you first send a message. From another computer, use HTTPS before saving it.</p>`},
				{fieldname: "api_key", fieldtype: "Password", label: __("API key"), length: 512, reqd: 1},
			],
			primary_action_label: __("Save key"),
			primary_action(values) {
				dialog.disable_primary_action();
				frappe.call({
					method: "abc360.api.save_api_key",
					args: {api_key: values.api_key},
					callback(r) { if (r.message?.connected) { dialog.hide(); showKeyState(true); composer.trigger("focus"); } },
					always() { dialog.enable_primary_action(); },
				});
			},
		});
		dialog.show();
	}

	function showKeyState(connected) {
		const area = panel.find(".abc360-assistant-popout-key").empty();
		if (connected) {
			area.append(`<span class="text-success"><i class="fa fa-circle"></i> API key saved</span>`);
			const change = $(`<button class="btn btn-default btn-xs">Change key</button>`).appendTo(area);
			change.on("click", connectKey);
			return;
		}
		const button = $(`<button class="btn btn-default btn-xs">Connect API key</button>`).appendTo(area);
		button.on("click", connectKey);
	}

	function checkKey() {
		frappe.call({method: "abc360.api.assistant_status", callback(r) { showKeyState(Boolean(r.message?.connected)); }});
	}

	function sendMessage(event) {
		event.preventDefault();
		if (busy) return;
		const text = composer.val().trim();
		if (!text) return;
		busy = true;
		composer.val("").prop("disabled", true);
		panel.find(".abc360-assistant-popout-compose button").prop("disabled", true);
		addMessage("user", text);
		history.push({role: "user", content: text});
		saveHistory();
		const pending = $(`<div class="abc360-assistant-popout-message assistant typing">Working…</div>`).appendTo(messages);
		frappe.call({
			method: "abc360.api.chat",
			args: {messages: JSON.stringify(history)},
			callback(r) {
				const reply = r.message?.reply || "I could not complete that request.";
				addMessage("assistant", reply);
				history.push({role: "assistant", content: reply});
				saveHistory();
			},
			always() {
				pending.remove();
				busy = false;
				composer.prop("disabled", false).trigger("focus");
				panel.find(".abc360-assistant-popout-compose button").prop("disabled", false);
			},
		});
	}

	function openPanel() {
		panel.addClass("open").attr("aria-hidden", "false");
		launcher.addClass("active");
		checkKey();
		composer.trigger("focus");
	}

	function closePanel() {
		panel.removeClass("open").attr("aria-hidden", "true");
		launcher.removeClass("active");
	}
	launcher.on("click", () => panel.hasClass("open") ? closePanel() : openPanel());
	panel.find(".abc360-assistant-close").on("click", closePanel);
	panel.find("form").on("submit", sendMessage);
})();
