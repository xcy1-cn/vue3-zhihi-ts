export interface CardListParams {
  /**
   * 状态 '0':可用，'1':已过期
   */
  cardStatus?: number;
  /**
   * 车牌号
   */
  carNumber?: string;
  /**
   * 页数
   */
  page: number;
  /**
   * 条数
   */
  pageSize: number;
  /**
   * 车主姓名
   */
  personName?: string;
}


/**
 * 数据
 */
export interface CardListData {
  rows: Card[];
  /**
   * 数据条数
   */
  total: number;
}

export interface Card {
  /**
   * 车辆品牌
   */
  carBrand: string;
  /**
   * 月卡状态 0可用，1已过期
   */
  cardStatus: number;
  /**
   * 车牌号
   */
  carNumber: string;
  /**
   * 月卡车辆id
   */
  id: number;
  /**
   * 车主姓名
   */
  personName: string;
  /**
   * 联系方式
   */
  phoneNumber: string;
  /**
   * 剩余有效天数
   */
  totalEffectiveDate: number;
}

/**
 * 新增月卡-请求参数对象
 */
export interface CardParams {
  /**
   * 车辆品牌
   */
  carBrand?: string;
  /**
   * 有效时间结束
   */
  cardEndDate?: string;
  /**
   * 有效时间开始
   */
  cardStartDate?: string;
  /**
   * 车牌号码
   */
  carNumber?: string;
  /**
   * 支付金额
   */
  paymentAmount?: number;
  /**
   * 支付方式,支付宝:Alipay,微信:WeChat,线下:Cash
   */
  paymentMethod?: 'Alipay' | 'WeChat' | 'Cash';
  /**
   * 车主姓名
   */
  personName?: string;
  /**
   * 联系方式
   */
  phoneNumber?: string;
  carInfoId? : number
}

export interface CardDetail {
    /**
     * 车辆品牌
     */
    carBrand: string;
    /**
     * 最近一次月卡结束时间
     */
    cardEndDate: string;
    /**
     * 最近一次月卡开始时间
     */
    cardStartDate: string;
    /**
     * 名下月卡有效状态 0有效，1已过期
     */
    cardStatus: number;
    /**
     * 车辆信息id
     */
    carInfoId: number;
    /**
     * 车牌号
     */
    carNumber: string;
    /**
     * 支付金额
     */
    paymentAmount: number;
    /**
     * 支付方式 支付方式,支付宝:Alipay,微信:WeChat,线下:Cash
     */
    paymentMethod: PaymentMethod;
    /**
     * 车主姓名
     */
    personName: string;
    /**
     * 联系方式
     */
    phoneNumber: PhoneNumber;
    /**
     * 充值记录id
     */
    rechargeId: number;
}