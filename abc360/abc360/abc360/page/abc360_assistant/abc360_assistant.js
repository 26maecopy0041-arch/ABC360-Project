frappe.pages["abc360-assistant"].on_page_load = function (wrapper) {
	const page = frappe.ui.make_app_page({ parent: wrapper, title: __("ABC 360 Assistant"), single_column: true });
	const root = $(page.body).addClass("abc360-assistant");
	const historyKey = `abc360-assistant-history:${frappe.session.user}`;
	let history = [];
	let busy = false;
	try { history = JSON.parse(localStorage.getItem(historyKey) || "[]"); } catch { history = []; }

	root.html(`
		<div class="abc360-chat-shell">
			<div class="abc360-chat-heading">
			<div><h2>ABC 360 Assistant</h2><p>Ask about ERP records, create drafts, or update draft business documents.</p></div>
				<div class="abc360-chat-connection"></div>
			</div>
			<div class="abc360-chat-messages" aria-live="polite"></div>
			<div class="abc360-chat-composer">
				<textarea rows="2" placeholder="Ask ABC 360 to find, create, or update a business record…"></textarea>
				<button class="btn btn-primary abc360-chat-send">Send</button>
			</div>
			<div class="abc360-chat-footnote">It follows your ERP permissions and can create or update records. Submittable documents stay drafts; it cannot submit, approve, delete, or pay.</div>
		</div>
	`);
	const messages = root.find(".abc360-chat-messages");
	const composer = root.find(".abc360-chat-composer textarea");
	const send = () => submitMessage();
	history.forEach((item) => addMessage(item.role, item.content));

	function addMessage(role, text) {
		const line = $(`<div class="abc360-chat-message ${role}"></div>`);
		line.text(text);
		messages.append(line);
		messages.scrollTop(messages[0].scrollHeight);
	}

	function showConnection(connected) {
		const area = root.find(".abc360-chat-connection").empty();
		if (connected) {
			area.append(`<span class="abc360-connected"><i class="fa fa-circle"></i> API key saved</span>`);
			const change = $(`<button class="btn btn-default btn-xs">Change key</button>`);
			change.on("click", showKeyDialog);
			area.append(change);
			const disconnect = $(`<button class="btn btn-default btn-xs">Disconnect</button>`);
			disconnect.on("click", () => frappe.call({
				method: "abc360.api.disconnect_api_key",
				callback: () => { history = []; messages.empty(); showConnection(false); },
			}));
			area.append(disconnect);
			return;
		}
		area.append(`<span class="text-muted">Connect your API key to start</span>`);
	}

	function showKeyDialog() {
		const dialog = new frappe.ui.Dialog({
			title: __("Connect an OpenAI API key"),
			fields: [
				{fieldtype: "HTML", options: `<p>Enter your own API key. It is saved encrypted for your ABC360 user and is never sent back to the browser. The key is verified when you send your first message. From another computer, connect over HTTPS before saving the key.</p>`},
				{fieldname: "api_key", fieldtype: "Password", label: __("API key"), length: 512, reqd: 1},
			],
			primary_action_label: __("Connect"),
			primary_action(values) {
				dialog.disable_primary_action();
				frappe.call({
					method: "abc360.api.save_api_key",
					args: {api_key: values.api_key},
					callback(r) {
						dialog.hide();
						if (r.message?.connected) showConnection(true);
					},
					always() { dialog.enable_primary_action(); },
				});
			},
		});
		dialog.show();
	}

	function submitMessage() {
		if (busy) return;
		const text = composer.val().trim();
		if (!text) return;
		busy = true;
		composer.val("").prop("disabled", true);
		root.find(".abc360-chat-send").prop("disabled", true);
		addMessage("user", text);
		history.push({role: "user", content: text});
		if (history.length > 40) history = history.slice(-40);
		localStorage.setItem(historyKey, JSON.stringify(history));
		const pending = $(`<div class="abc360-chat-message assistant typing">Working…</div>`);
		messages.append(pending);
		frappe.call({
			method: "abc360.api.chat",
			args: {messages: JSON.stringify(history)},
			callback(r) {
				pending.remove();
				const reply = r.message?.reply || "I couldn’t complete that request.";
				addMessage("assistant", reply);
				history.push({role: "assistant", content: reply});
				localStorage.setItem(historyKey, JSON.stringify(history));
			},
			always() {
				pending.remove();
				busy = false;
				composer.prop("disabled", false).trigger("focus");
				root.find(".abc360-chat-send").prop("disabled", false);
			},
		});
	}

	root.find(".abc360-chat-send").on("click", send);
	composer.on("keydown", (event) => {
		if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); send(); }
	});

	frappe.call({
		method: "abc360.api.assistant_status",
		callback(r) {
			const connected = Boolean(r.message?.connected);
			showConnection(connected);
			if (!connected) showKeyDialog();
		},
	});
};
