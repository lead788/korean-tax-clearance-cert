'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestTaxClearanceCert: { path: "/rest/req_tax_clearance_cert", method: "POST" },
	getTaxClearanceCert: { path: "/rest/get_tax_clearance_cert", method: "POST" },
	requestFactCert: { path: "/rest/req_fact_cert", method: "POST" },
	getFactCert: { path: "/rest/get_fact_cert", method: "POST" },
	requestIncomeAmountCert: { path: "/rest/req_income_amount_cert", method: "POST" },
	getIncomeAmountCert: { path: "/rest/get_income_amount_cert", method: "POST" },
	requestFinancialStatementCert: { path: "/rest/req_financial_statement_cert", method: "POST" },
	getFinancialStatementCert: { path: "/rest/get_financial_statement_cert", method: "POST" },
	requestVatTaxBaseCert: { path: "/rest/req_vat_tax_base_cert", method: "POST" },
	getVatTaxBaseCert: { path: "/rest/get_vat_tax_base_cert", method: "POST" },
	requestClosureCert: { path: "/rest/req_closure_cert", method: "POST" },
	getClosureCert: { path: "/rest/get_closure_cert", method: "POST" },
	requestLocalTaxClearanceCert: { path: "/rest/req_local_tax_clearance_cert", method: "POST" },
	getLocalTaxClearanceCert: { path: "/rest/get_local_tax_clearance_cert", method: "POST" },
};

/** 납세증명서 조회 요청 */
function requestTaxClearanceCert(input, options) {
	return request(OPS.requestTaxClearanceCert, input, options);
}

/** 납세증명서 결과 조회 */
function getTaxClearanceCert(input, options) {
	return request(OPS.getTaxClearanceCert, input, options);
}

/** 납부내역증명(납세사실증명) 조회 요청 */
function requestFactCert(input, options) {
	return request(OPS.requestFactCert, input, options);
}

/** 납부내역증명(납세사실증명) 결과 조회 */
function getFactCert(input, options) {
	return request(OPS.getFactCert, input, options);
}

/** 소득금액증명 조회 요청 */
function requestIncomeAmountCert(input, options) {
	return request(OPS.requestIncomeAmountCert, input, options);
}

/** 소득금액증명 결과 조회 */
function getIncomeAmountCert(input, options) {
	return request(OPS.getIncomeAmountCert, input, options);
}

/** 표준재무제표증명 조회 요청 */
function requestFinancialStatementCert(input, options) {
	return request(OPS.requestFinancialStatementCert, input, options);
}

/** 표준재무제표증명 결과 조회 */
function getFinancialStatementCert(input, options) {
	return request(OPS.getFinancialStatementCert, input, options);
}

/** 부가가치세 과세표준증명 조회 요청 */
function requestVatTaxBaseCert(input, options) {
	return request(OPS.requestVatTaxBaseCert, input, options);
}

/** 부가가치세 과세표준증명 결과 조회 */
function getVatTaxBaseCert(input, options) {
	return request(OPS.getVatTaxBaseCert, input, options);
}

/** 폐업사실증명 조회 요청 */
function requestClosureCert(input, options) {
	return request(OPS.requestClosureCert, input, options);
}

/** 폐업사실증명 결과 조회 */
function getClosureCert(input, options) {
	return request(OPS.getClosureCert, input, options);
}

/** 지방세 납세증명서 조회 요청 */
function requestLocalTaxClearanceCert(input, options) {
	return request(OPS.requestLocalTaxClearanceCert, input, options);
}

/** 지방세 납세증명서 결과 조회 */
function getLocalTaxClearanceCert(input, options) {
	return request(OPS.getLocalTaxClearanceCert, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForTaxClearanceCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getTaxClearanceCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForFactCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getFactCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForIncomeAmountCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getIncomeAmountCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForFinancialStatementCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getFinancialStatementCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForVatTaxBaseCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getVatTaxBaseCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForClosureCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getClosureCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForLocalTaxClearanceCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getLocalTaxClearanceCert({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestTaxClearanceCert: bind(requestTaxClearanceCert),
		getTaxClearanceCert: bind(getTaxClearanceCert),
		requestFactCert: bind(requestFactCert),
		getFactCert: bind(getFactCert),
		requestIncomeAmountCert: bind(requestIncomeAmountCert),
		getIncomeAmountCert: bind(getIncomeAmountCert),
		requestFinancialStatementCert: bind(requestFinancialStatementCert),
		getFinancialStatementCert: bind(getFinancialStatementCert),
		requestVatTaxBaseCert: bind(requestVatTaxBaseCert),
		getVatTaxBaseCert: bind(getVatTaxBaseCert),
		requestClosureCert: bind(requestClosureCert),
		getClosureCert: bind(getClosureCert),
		requestLocalTaxClearanceCert: bind(requestLocalTaxClearanceCert),
		getLocalTaxClearanceCert: bind(getLocalTaxClearanceCert),
		waitForTaxClearanceCert: function (id, options) { return waitForTaxClearanceCert(id, Object.assign({}, base, options)); },
		waitForFactCert: function (id, options) { return waitForFactCert(id, Object.assign({}, base, options)); },
		waitForIncomeAmountCert: function (id, options) { return waitForIncomeAmountCert(id, Object.assign({}, base, options)); },
		waitForFinancialStatementCert: function (id, options) { return waitForFinancialStatementCert(id, Object.assign({}, base, options)); },
		waitForVatTaxBaseCert: function (id, options) { return waitForVatTaxBaseCert(id, Object.assign({}, base, options)); },
		waitForClosureCert: function (id, options) { return waitForClosureCert(id, Object.assign({}, base, options)); },
		waitForLocalTaxClearanceCert: function (id, options) { return waitForLocalTaxClearanceCert(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestTaxClearanceCert;
module.exports.default = requestTaxClearanceCert;
Object.assign(module.exports, { requestTaxClearanceCert, getTaxClearanceCert, requestFactCert, getFactCert, requestIncomeAmountCert, getIncomeAmountCert, requestFinancialStatementCert, getFinancialStatementCert, requestVatTaxBaseCert, getVatTaxBaseCert, requestClosureCert, getClosureCert, requestLocalTaxClearanceCert, getLocalTaxClearanceCert, waitForTaxClearanceCert, waitForFactCert, waitForIncomeAmountCert, waitForFinancialStatementCert, waitForVatTaxBaseCert, waitForClosureCert, waitForLocalTaxClearanceCert, createClient, ApickError });
