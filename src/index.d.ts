export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestTaxClearanceCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 증명 종류(선택·B0006 납세증명서·B0010 해외이주용). 보내지 않으면 B0006 입니다. 해외이주용은 submit_to 를 06 으로 보냅니다. */
	cert_type: string;
	/** 귀속연도 4자리(최근 5년) */
	year: string;
	/** 수납기간 시작월 2자리(01~12, 생략 시 01) */
	start_month?: string;
	/** 수납기간 종료월 2자리(01~12, 생략 시 12) */
	end_month?: string;
	/** 세목 코드 2자리(10 종합소득세·41 부가가치세·99 기타) */
	itrf_cd: string;
	/** 발급유형(1 한글·2 영문, 생략 시 1) */
	issuance?: string;
	/** 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. */
	submit_to: string;
	/** 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. */
	delivery: string;
	/** 발급희망수량 1~5(생략 시 1) */
	quantity?: string;
	/** 이메일(미입력 시 회원정보) */
	email?: string;
	/** 팩스번호(팩스 발송 시 필수) */
	fax_no?: string;
	/** 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) */
	format?: string;
	/** 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. */
	agreed?: boolean;
}
/** 납세증명서 조회 요청 */
export function requestTaxClearanceCert(input: RequestTaxClearanceCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetTaxClearanceCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 납세증명서 결과 조회 */
export function getTaxClearanceCert(input: GetTaxClearanceCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestFactCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 귀속연도 4자리(최근 5년) */
	year: string;
	/** 수납기간 시작월 2자리(01~12, 생략 시 01) */
	start_month?: string;
	/** 수납기간 종료월 2자리(01~12, 생략 시 12) */
	end_month?: string;
	/** 세목 코드 2자리(10 종합소득세·41 부가가치세·99 기타) */
	itrf_cd: string;
	/** 발급유형(1 한글·2 영문, 생략 시 1) */
	issuance?: string;
	/** 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. */
	use_purpose: string;
	/** 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. */
	submit_to: string;
	/** 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. */
	delivery: string;
	/** 발급희망수량 1~5(생략 시 1) */
	quantity?: string;
	/** 이메일(미입력 시 회원정보) */
	email?: string;
	/** 팩스번호(팩스 발송 시 필수) */
	fax_no?: string;
	/** 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) */
	format?: string;
}
/** 납부내역증명(납세사실증명) 조회 요청 */
export function requestFactCert(input: RequestFactCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetFactCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 납부내역증명(납세사실증명) 결과 조회 */
export function getFactCert(input: GetFactCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestIncomeAmountCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 귀속연도 4자리(최근 5년) */
	year: string;
	/** 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. */
	use_purpose: string;
	/** 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. */
	submit_to: string;
	/** 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. */
	delivery: string;
	/** 금액 공개 여부 Y/N(생략 시 N) */
	amount_open_yn?: string;
	/** 소득발생처 공개 여부 Y/N(생략 시 Y) */
	income_source_open_yn?: string;
	/** 원천징수의무자 전체 표시 Y/N(생략 시 N) */
	withholding_all_print_yn?: string;
	/** 주소 공개 여부 Y/N(생략 시 N) */
	address_open_yn?: string;
	/** 주민등록번호 공개 여부 Y/N(생략 시 N) */
	resno_open_yn?: string;
	/** 발급희망수량 1~5(생략 시 1) */
	quantity?: string;
	/** 이메일(미입력 시 회원정보) */
	email?: string;
	/** 팩스번호(팩스 발송 시 필수) */
	fax_no?: string;
	/** 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) */
	format?: string;
}
/** 소득금액증명 조회 요청 */
export function requestIncomeAmountCert(input: RequestIncomeAmountCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetIncomeAmountCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 소득금액증명 결과 조회 */
export function getIncomeAmountCert(input: GetIncomeAmountCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestFinancialStatementCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 사업자등록번호 10자리 */
	business_no: string;
	/** 귀속연도 4자리(최근 5년) */
	year: string;
	/** 영문 증명 여부 Y/N(기본 N) */
	engl_yn?: string;
	/** 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. */
	use_purpose: string;
	/** 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. */
	submit_to: string;
	/** 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. */
	delivery: string;
	/** 발급희망수량 1~5(생략 시 1) */
	quantity?: string;
	/** 이메일(미입력 시 회원정보) */
	email?: string;
	/** 팩스번호(팩스 발송 시 필수) */
	fax_no?: string;
	/** 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) */
	format?: string;
	/** 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. */
	agreed?: boolean;
}
/** 표준재무제표증명 조회 요청 */
export function requestFinancialStatementCert(input: RequestFinancialStatementCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetFinancialStatementCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 표준재무제표증명 결과 조회 */
export function getFinancialStatementCert(input: GetFinancialStatementCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestVatTaxBaseCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 사업자등록번호 10자리 */
	business_no: string;
	/** 귀속연도 4자리(최근 5년) */
	year: string;
	/** 과세기간(1=1기, 2=2기, all=연간) */
	period?: string;
	/** 영문 증명 여부 Y/N(기본 N) */
	engl_yn?: string;
	/** 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. */
	use_purpose: string;
	/** 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. */
	submit_to: string;
	/** 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. */
	delivery: string;
	/** 발급희망수량 1~5(생략 시 1) */
	quantity?: string;
	/** 이메일(미입력 시 회원정보) */
	email?: string;
	/** 팩스번호(팩스 발송 시 필수) */
	fax_no?: string;
	/** 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) */
	format?: string;
	/** 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. */
	agreed?: boolean;
}
/** 부가가치세 과세표준증명 조회 요청 */
export function requestVatTaxBaseCert(input: RequestVatTaxBaseCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetVatTaxBaseCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 부가가치세 과세표준증명 결과 조회 */
export function getVatTaxBaseCert(input: GetVatTaxBaseCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestClosureCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 사업자등록번호 10자리 */
	business_no: string;
	/** 영문 증명 여부 Y/N(기본 N) */
	engl_yn?: string;
	/** 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. */
	use_purpose: string;
	/** 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. */
	submit_to: string;
	/** 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. */
	delivery: string;
	/** 발급희망수량 1~5(생략 시 1) */
	quantity?: string;
	/** 이메일(미입력 시 회원정보) */
	email?: string;
	/** 팩스번호(팩스 발송 시 필수) */
	fax_no?: string;
	/** 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) */
	format?: string;
	/** 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. */
	agreed?: boolean;
}
/** 폐업사실증명 조회 요청 */
export function requestClosureCert(input: RequestClosureCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetClosureCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 폐업사실증명 결과 조회 */
export function getClosureCert(input: GetClosureCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestLocalTaxClearanceCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 납세자 주소(기본주소). 예: 서울특별시 구로구 디지털로 1 */
	address: string;
	/** 우편번호 5자리. 생략 가능 */
	zipcode?: string;
	/** 상세주소. 예: 101동 1001호 */
	addressDetail?: string;
	/** 용도. 대금수령·해외이주·부동산신탁동기·기타 중 하나. 기본 기타 */
	purpose?: string;
	/** 주민등록번호 표기. 전체표기 또는 일부표기. 기본 일부표기 */
	rrnoDisplay?: string;
	/** 납세자명. 생략하면 신청인 성명 */
	payer?: string;
}
/** 지방세 납세증명서 조회 요청 */
export function requestLocalTaxClearanceCert(input: RequestLocalTaxClearanceCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetLocalTaxClearanceCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 지방세 납세증명서 결과 조회 */
export function getLocalTaxClearanceCert(input: GetLocalTaxClearanceCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForTaxClearanceCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForFactCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForIncomeAmountCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForFinancialStatementCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForVatTaxBaseCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForClosureCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForLocalTaxClearanceCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestTaxClearanceCert(input: RequestTaxClearanceCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getTaxClearanceCert(input: GetTaxClearanceCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestFactCert(input: RequestFactCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getFactCert(input: GetFactCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestIncomeAmountCert(input: RequestIncomeAmountCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getIncomeAmountCert(input: GetIncomeAmountCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestFinancialStatementCert(input: RequestFinancialStatementCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getFinancialStatementCert(input: GetFinancialStatementCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestVatTaxBaseCert(input: RequestVatTaxBaseCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getVatTaxBaseCert(input: GetVatTaxBaseCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestClosureCert(input: RequestClosureCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getClosureCert(input: GetClosureCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestLocalTaxClearanceCert(input: RequestLocalTaxClearanceCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getLocalTaxClearanceCert(input: GetLocalTaxClearanceCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForTaxClearanceCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForFactCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForIncomeAmountCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForFinancialStatementCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForVatTaxBaseCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForClosureCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForLocalTaxClearanceCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestTaxClearanceCert;
export default main;
