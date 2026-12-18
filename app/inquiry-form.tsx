"use client";
import { useEffect, useRef, useState } from "react";
import { buildInquiry, inquiryReference, procurementGroup, purchaseTypes, safeSourcePath } from "./inquiry-utils";

export function InquiryForm({ initialProduct = "", compact = false, locale = "en" }: { initialProduct?: string; compact?: boolean; locale?: "en" | "es" | "fr" | "ar" | "pt" }) {
  const t = (en: string, es: string, fr: string, ar: string, pt = en) => ({ en, es, fr, ar, pt })[locale];
  const form = useRef<HTMLFormElement>(null);
  const reference = useRef("");
  const measurementId = useRef("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);
  const busy = useRef(false);
  useEffect(() => {
    const element = form.current;
    if (!element) return;
    const params = new URLSearchParams(location.search);
    const product = element.elements.namedItem("product") as HTMLInputElement;
    if (!product.value) product.value = (params.get("product") ?? "").slice(0, 240);
    const type = params.get("purchaseType");
    if (purchaseTypes.some(item => item === type)) (element.elements.namedItem("purchaseType") as HTMLSelectElement).value = type!;
  }, []);
  async function submit() {
    const element = form.current;
    if (busy.current || saved || !element?.reportValidity()) return;
    const data = Object.fromEntries(new FormData(element).entries()) as Record<string, string>;
    if (!data.email) { setNotice(t("Please enter your email so we can reply to your saved inquiry.", "Introduce tu correo para que podamos responder.", "Indiquez votre adresse e-mail pour recevoir une réponse.", "أدخل بريدك الإلكتروني لنتمكن من الرد على طلبك.", "Indique o seu e-mail para podermos responder à sua consulta.")); (element.elements.namedItem("email") as HTMLInputElement).focus(); return; }
    if (data.consent !== "on") { setNotice(t("Please agree to inquiry processing before submitting.", "Acepta el tratamiento de la consulta antes de enviarla.", "Veuillez accepter le traitement de votre demande.", "يرجى الموافقة على معالجة طلب عرض السعر قبل الإرسال.", "Aceite o tratamento da consulta antes de enviar.")); (element.elements.namedItem("consent") as HTMLInputElement).focus(); return; }
    reference.current ||= inquiryReference();
    measurementId.current ||= crypto.randomUUID();
    const params = new URLSearchParams(location.search);
    const source = safeSourcePath(params.get("source")) ?? safeSourcePath(location.pathname) ?? safeSourcePath(document.referrer) ?? "/contact/";
    busy.current = true;
    setPending(true);
    setNotice(t("Saving your inquiry… Please keep this page open.", "Guardando tu consulta… Mantén esta página abierta.", "Enregistrement en cours… Gardez cette page ouverte.", "جارٍ حفظ الطلب. يرجى إبقاء الصفحة مفتوحة.", "A guardar a sua consulta… Mantenha esta página aberta."));
    try {
      const response = await fetch("/api/inquiries/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, consent: true, reference: reference.current, source, productUrl: params.get("productUrl") ?? "" }), signal: AbortSignal.timeout(35000) });
      const result = await response.json();
      if (!response.ok || !result.saved || result.reference !== reference.current) throw new Error(result.error || "We could not confirm your submission.");
      setSaved(true);
      setNotice(t("Your inquiry has been saved. Reference: ", "Tu consulta se ha guardado. Referencia: ", "Votre demande a été enregistrée. Référence : ", "تم حفظ طلبك. رقم المرجع: ", "A sua consulta foi guardada. Referência: ") + result.reference + t(". Keep this reference for follow-up. For urgent enquiries, also send your brief on WhatsApp below.", ". Guarda esta referencia. Para consultas urgentes, también puedes enviar el mensaje por WhatsApp.", ". Conservez cette référence pour le suivi.", " احتفظ بهذا الرقم للمتابعة.", ". Guarde esta referência. Para pedidos urgentes, envie também por WhatsApp abaixo."));
      if (!/TEST ONLY/i.test(data.product)) document.dispatchEvent(new CustomEvent("jozing:inquiry-saved", { detail: { purchase_type: data.purchaseType, source_group: procurementGroup(source), measurement_id: measurementId.current } }));
    } catch (error) {
      const message = error instanceof Error && !["TimeoutError", "AbortError", "TypeError"].includes(error.name) ? error.message : "Connection interrupted; we could not confirm whether your inquiry was saved. Retry with this form or contact us directly.";
      setNotice(t(message + " Reference: ", "No pudimos confirmar que se guardó tu consulta. Puedes reintentar o contactar por WhatsApp o correo. Referencia: ", "Enregistrement non confirmé. Réessayez ou contactez-nous. Référence : ", "تعذّر تأكيد حفظ الطلب. يمكنك إعادة المحاولة أو التواصل معنا. رقم المرجع: ", "Não foi possível confirmar o envio. Tente novamente ou contacte por WhatsApp ou e-mail. Referência: ") + reference.current + t(". WhatsApp and email remain available below.", ".", ".", ".", "."));
    } finally { busy.current = false; setPending(false); }
  }
  function handoff(channel: "whatsapp" | "email") {
    const element = form.current;
    if (!element?.reportValidity()) return;
    const data = Object.fromEntries(new FormData(element).entries()) as Record<string, string>;
    const params = new URLSearchParams(location.search);
    const source = safeSourcePath(params.get("source")) ?? safeSourcePath(location.pathname) ?? safeSourcePath(document.referrer) ?? "/contact/";
    reference.current ||= inquiryReference();
    const text = buildInquiry(data, reference.current, source, params.get("productUrl") ?? "");
    const href = channel === "whatsapp" ? "https://wa.me/8617825907898?text=" + encodeURIComponent(text) : "mailto:sales_b2b@jozing.cn?subject=" + encodeURIComponent("JOZING " + reference.current + " " + data.purchaseType + " inquiry") + "&body=" + encodeURIComponent(text);
    document.dispatchEvent(new CustomEvent("jozing:inquiry-handoff", { detail: { channel, purchase_type: data.purchaseType, source_group: procurementGroup(source) } }));
    if (channel === "whatsapp") window.open(href, "_blank", "noopener,noreferrer");
    else window.location.href = href;
    setNotice(t((saved ? "Your inquiry is already saved. " : "") + "Reference " + reference.current + ". Please send the prepared message in " + (channel === "whatsapp" ? "WhatsApp" : "your email app") + (saved ? " if you also want to follow up through that channel." : ". JOZING receives this message only after you send it there."), "Referencia " + reference.current + ". Envía el mensaje preparado en " + (channel === "whatsapp" ? "WhatsApp" : "tu aplicación de correo") + ". JOZING solo recibe ese mensaje cuando lo envías allí.", "Référence " + reference.current + ". Envoyez le message préparé dans " + (channel === "whatsapp" ? "WhatsApp" : "votre messagerie") + " pour le transmettre à JOZING.", "رقم المرجع: " + reference.current + ". أرسل الرسالة من " + (channel === "whatsapp" ? "واتساب" : "تطبيق البريد الإلكتروني") + " لتصل إلى جوزينغ.", "Referência " + reference.current + ". Envie a mensagem preparada no " + (channel === "whatsapp" ? "WhatsApp" : "seu aplicativo de e-mail") + " para que a JOZING a receba."));
  }
  return <form ref={form} className={`rfq-form${compact ? " rfq-form-compact" : ""}`} onSubmit={event => { event.preventDefault(); void submit(); }} onChange={() => { if (!busy.current) { reference.current = ""; measurementId.current = ""; setNotice(""); setSaved(false); } }}>
    <fieldset disabled={pending} className="inquiry-fields">
    <div className="form-row"><label>{t("Work email", "Correo de empresa", "E-mail professionnel", "البريد الإلكتروني للعمل", "E-mail comercial")}<input name="email" type="email" dir="ltr" placeholder={t("buyer@example.com", "nombre@empresa.com", "achats@exemple.fr", "buyer@example.com", "compras@empresa.co.ao")} maxLength={160} /></label><label>{t("Country / market", "País / mercado", "Pays ou marché", "بلد الوصول", "País / mercado")}<input name="country" type="text" placeholder={t("e.g. UAE", "Ej. Perú", "Ex. Sénégal ou Côte d’Ivoire", "مثال: المملكة العربية السعودية", "Ex. Angola")} required maxLength={80} /></label></div>
    <label>{t("Purchase type", "Tipo de compra", "Type d’achat", "نوع الشراء", "Tipo de compra")}<select name="purchaseType" defaultValue="Ready stock">{purchaseTypes.map((type, i) => <option key={type} value={type}>{t(type, ["Stock disponible", "OEM / ODM", "Contenedor mixto", "Aún por definir"][i], ["Stock disponible", "OEM / ODM", "Conteneur mixte", "À définir"][i], ["مخزون جاهز", "تصنيع حسب الطلب (OEM / ODM)", "حاوية مختلطة", "لم أحدد بعد"][i], ["Stock disponível", "OEM / ODM", "Contentor misto", "Ainda por definir"][i])}</option>)}</select></label>
    <label>{t("Product / reference", "Producto / referencia", "Produit ou référence", "الصنف أو المرجع", "Produto / referência")}<input name="product" type="text" defaultValue={initialProduct} placeholder={t("Product name, code or image reference", "Nombre, código o referencia de imagen", "Nom du produit, code ou photo", "اسم الصنف أو رمزه أو مرجع الصورة", "Nome do produto, código ou referência")} required maxLength={240} /></label>
    <div className="form-row"><label>{t("Required quantity", "Cantidad requerida", "Quantité souhaitée", "الكمية المطلوبة", "Quantidade pretendida")}<input name="quantity" type="text" placeholder={t("e.g. 3 tons / 2,000 sets", "Ej. 3 toneladas / un contenedor", "Ex. 5 tonnes ou un conteneur 40HQ", "مثال: ٣ أطنان أو ٢٠٠٠ طقم", "Ex. 5 toneladas / 50 caixas / 1 contentor")} required maxLength={100} /></label><label>{t("Destination port", "Puerto o ciudad de destino", "Port ou ville de destination", "ميناء أو مدينة الوصول", "Porto ou cidade de destino")}<input name="destination" type="text" placeholder={t("e.g. Durban, Lagos or Mombasa", "Ej. Callao o Santa Cruz de la Sierra", "Ex. Dakar, Abidjan, Cotonou ou Matadi", "مثال: جبل علي أو الإسكندرية", "Ex. Porto de Luanda ou Lobito")} maxLength={100} /></label></div>
    <label>{t("Additional requirements", "Requisitos adicionales", "Précisions", "متطلبات إضافية", "Requisitos adicionais")}<textarea name="message" placeholder={t("Target price, packing, logo, glaze, delivery timing...", "Presupuesto, tipos de piezas, embalaje, fecha prevista…", "Conditionnement, budget, délais ou assortiment souhaité…", "المقاسات، التعبئة، الميزانية أو موعد الاستلام المطلوب", "Preço-alvo, embalagem, sortido aceite, prazo previsto…")} rows={compact ? 3 : 4} maxLength={1500} /></label>
    <label className="inquiry-trap" aria-hidden="true">Website<input name="website" autoComplete="off" tabIndex={-1} /></label>
    <label className="inquiry-consent"><input name="consent" type="checkbox" /> <span>{t("I agree that JOZING may save this brief and contact me about my inquiry.", "Acepto que JOZING guarde esta consulta y me contacte para responderla.", "J’accepte que JOZING enregistre cette demande et me contacte pour y répondre.", "أوافق على أن تحفظ جوزينغ هذا الطلب وتتواصل معي بشأنه.", "Concordo que a JOZING guarde esta consulta e me contacte para responder.")} <a href="/inquiry-privacy/">{t("Inquiry privacy", "Privacidad de consultas", "Confidentialité (en anglais)", "خصوصية طلبات الأسعار (بالإنجليزية)", "Privacidade de consultas")}</a></span></label>
    <button className="submit-link" type="submit" disabled={saved || pending}><span>{pending ? t("Saving inquiry…", "Guardando…", "Enregistrement…", "جارٍ حفظ الطلب…", "A guardar…") : saved ? t("Inquiry saved", "Consulta guardada", "Demande enregistrée", "تم حفظ الطلب", "Consulta guardada") : t("Submit inquiry to JOZING", "Solicitar cotización a JOZING", "Envoyer ma demande de devis", "إرسال طلب عرض السعر", "Solicitar cotação à JOZING")}</span><span aria-hidden="true">→</span></button>
    <button className="email-link inquiry-email-button" type="button" onClick={() => handoff("whatsapp")}>{t("Or continue on WhatsApp", "O continuar por WhatsApp", "Continuer sur WhatsApp", "المتابعة عبر واتساب", "Ou continuar no WhatsApp")}</button>
    <button className="email-link inquiry-email-button" type="button" onClick={() => handoff("email")}>{t("Prepare the same inquiry by email", "Preparar esta consulta por correo", "Préparer cette demande par e-mail", "تجهيز الطلب بالبريد الإلكتروني", "Preparar esta consulta por e-mail")}</button>
    </fieldset>
    <p className="inquiry-notice" role="status">{notice}</p>
    <small>{t("Online submission is complete only when you see “Your inquiry has been saved.” WhatsApp and email options open a prepared message that you must send in the selected app. Stock, price, packing and delivery are reconfirmed for each order.", "El envío se completa al ver «Tu consulta se ha guardado». Las opciones de WhatsApp y correo preparan un mensaje que debes enviar en esa aplicación. Stock, precio, embalaje y entrega se confirman para cada pedido.", "Votre demande est enregistrée lorsque la confirmation apparaît. Par WhatsApp ou e-mail, envoyez le message préparé dans votre application. Disponibilité, prix, emballage et livraison sont confirmés pour chaque commande.", "يكتمل الإرسال عند ظهور تأكيد الحفظ. عند استخدام واتساب أو البريد الإلكتروني، أرسل الرسالة من التطبيق. نؤكد المخزون والسعر والتعبئة والتسليم لكل طلب.", "O envio fica concluído ao surgir «A sua consulta foi guardada». As opções de WhatsApp e e-mail preparam uma mensagem que deve enviar na aplicação. Stock, preço, embalagem e entrega são confirmados para cada encomenda.")}</small>
    <noscript>{t("Please email", "Escríbenos a", "Écrivez-nous à", "للتواصل عبر البريد الإلكتروني", "Envie e-mail para")} sales_b2b@jozing.cn / WhatsApp +8617825907898.</noscript>
  </form>;
}
