"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var OrderService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const rxjs_1 = require("rxjs");
const order_schema_1 = require("../schemas/order.schema");
const request_schema_1 = require("../schemas/request.schema");
let OrderService = OrderService_1 = class OrderService {
    constructor(httpService, orderModel, requestModel) {
        this.httpService = httpService;
        this.orderModel = orderModel;
        this.requestModel = requestModel;
        this.accessToken = null;
        this.tokenExpiresAt = 0;
        this.logger = new common_1.Logger(OrderService_1.name);
        this.baseUrl = process.env.FEDEX_BASE_URL || 'https://fedex.com';
        this.clientId = process.env.FEDEX_CLIENT_ID;
        this.clientSecret = process.env.FEDEX_CLIENT_SECRET;
    }
    async createOrder(createOrderDto) {
        const order = await this.orderModel.findOne({ poNumber: createOrderDto.poNumber });
        if (order)
            throw new common_1.HttpException('Order with this number already exists', common_1.HttpStatus.BAD_REQUEST);
        const createdOrder = await this.orderModel.create(createOrderDto);
        if (!createdOrder)
            throw new common_1.HttpException('Order has not been created', common_1.HttpStatus.BAD_REQUEST);
        const request = await this.requestModel.findOne({ requestNumber: createOrderDto.requestNumber });
        if (!request)
            throw new common_1.HttpException('Request is not exist', common_1.HttpStatus.BAD_REQUEST);
        const updatedItems = await request.items.map((requestItem) => {
            for (let index = 0; index < createOrderDto.items.length; index++) {
                const orderItem = createOrderDto.items[index];
                if (requestItem.pn === orderItem.pn) {
                    requestItem.poRef = createOrderDto.poNumber;
                }
            }
            return requestItem;
        });
        await this.requestModel.findOneAndUpdate({ requestNumber: createOrderDto.requestNumber }, { items: updatedItems });
        return createdOrder;
    }
    async getOrders(getOrdersDto) {
        const ordersNumber = await this.orderModel.find().count();
        if (!ordersNumber)
            throw new common_1.HttpException('Orders not found', common_1.HttpStatus.BAD_REQUEST);
        const numberUnitsToScip = getOrdersDto.page === 1 ? 0 : (getOrdersDto.page - 1) * getOrdersDto.ordersAtPage;
        const orders = await this.orderModel
            .find({ status: getOrdersDto.statusFilter })
            .sort({ poDate: -1 })
            .skip(numberUnitsToScip)
            .limit(getOrdersDto.ordersAtPage);
        if (!orders.length)
            throw new common_1.HttpException('Orders not found', common_1.HttpStatus.BAD_REQUEST);
        const ordersFiltered = await this.orderModel.find({ status: getOrdersDto.statusFilter }).count();
        return {
            totalPages: Math.ceil(ordersFiltered / getOrdersDto.ordersAtPage),
            currentPage: getOrdersDto.page,
            orders: orders
        };
    }
    async approveOrder(approveOrderDto) {
        const date = new Date();
        const order = await this.orderModel.findOneAndUpdate({ poNumber: approveOrderDto.poNumber }, {
            status: 'approved',
            approvedBy: approveOrderDto.approvedBy,
            approvedDate: date.toISOString().split('T')[0],
        });
        if (!order)
            throw new common_1.HttpException('Order is not exists', common_1.HttpStatus.BAD_REQUEST);
        await order.statusHistory.push({
            date: date.toISOString().split('T')[0],
            status: 'approved',
            remark: '',
            user: approveOrderDto.approvedBy
        });
        await order.save();
        const updatedOrder = await this.orderModel.findOne({ poNumber: approveOrderDto.poNumber });
        return updatedOrder;
    }
    async acceptOrder(acceptOrderDto) {
        const date = new Date();
        const order = await this.orderModel.findOneAndUpdate({ poNumber: acceptOrderDto.poNumber }, {
            status: 'accepted',
            acceptedBy: acceptOrderDto.acceptedBy,
            approvedDate: date.toISOString().split('T')[0],
        });
        if (!order)
            throw new common_1.HttpException('Order is not exists', common_1.HttpStatus.BAD_REQUEST);
        await order.statusHistory.push({
            date: date.toISOString().split('T')[0],
            status: 'accepted',
            remark: '',
            user: acceptOrderDto.acceptedBy
        });
        await order.save();
        const updatedOrder = await this.orderModel.findOne({ poNumber: acceptOrderDto.poNumber });
        return updatedOrder;
    }
    async cancelOrder(cancelOrderDto) {
        const date = new Date();
        const order = await this.orderModel.findOneAndUpdate({ poNumber: cancelOrderDto.poNumber }, {
            status: 'cancelled',
            approvedDate: date.toISOString().split('T')[0],
        });
        if (!order)
            throw new common_1.HttpException('Order is not exists', common_1.HttpStatus.BAD_REQUEST);
        await order.statusHistory.push({
            date: date.toISOString().split('T')[0],
            status: 'cancelled',
            remark: '',
            user: cancelOrderDto.canceledBy
        });
        await order.save();
        const request = await this.requestModel.findOne({ requestNumber: order.requestNumber });
        if (!request)
            throw new common_1.HttpException('Request is not exist', common_1.HttpStatus.BAD_REQUEST);
        const updatedItems = await request.items.map((requestItem) => {
            for (let index = 0; index < order.items.length; index++) {
                const orderItem = order.items[index];
                if (requestItem.pn === orderItem.pn) {
                    requestItem.poRef = 'no';
                }
            }
            return requestItem;
        });
        await this.requestModel.findOneAndUpdate({ requestNumber: order.requestNumber }, { items: updatedItems });
        const updatedOrder = await this.orderModel.findOne({ poNumber: cancelOrderDto.poNumber });
        return updatedOrder;
    }
    async updateOrderStatus(updateOrderStatusDto) {
        const date = new Date();
        const order = await this.orderModel.findOneAndUpdate({ poNumber: updateOrderStatusDto.poNumber }, { status: updateOrderStatusDto.status, fedexNumber: updateOrderStatusDto.fedexNumber });
        if (!order)
            throw new common_1.HttpException('Order is not exists', common_1.HttpStatus.BAD_REQUEST);
        await order.statusHistory.push({
            date: date.toISOString().split('T')[0],
            status: updateOrderStatusDto.status,
            remark: updateOrderStatusDto.remark,
            user: updateOrderStatusDto.user
        });
        await order.save();
        if (updateOrderStatusDto.status === 'closed') {
            const request = await this.requestModel.findOneAndUpdate({ requestNumber: order.requestNumber }, {
                status: 'closed',
            });
            if (!request)
                throw new common_1.HttpException('Request is not exists', common_1.HttpStatus.BAD_REQUEST);
            await request.statusHistory.push({
                date: date.toISOString().split('T')[0],
                status: 'approved',
                remark: '',
                user: updateOrderStatusDto.user
            });
            await request.save();
        }
        const updatedOrder = await this.orderModel.findOne({ poNumber: updateOrderStatusDto.poNumber });
        return updatedOrder;
    }
    async getPrintOrders(getPrintOrdersDto) {
        const orders = await this.orderModel.find(({
            status: getPrintOrdersDto.statusFilter,
        })).sort({ requestNumber: 1 });
        if (!orders.length)
            throw new common_1.HttpException('Orders not found', common_1.HttpStatus.BAD_REQUEST);
        return orders;
    }
    onModuleInit() {
        this.httpService.axiosRef.interceptors.request.use((config) => {
            var _a;
            this.logger.debug(`FedEx Request: ${(_a = config.method) === null || _a === void 0 ? void 0 : _a.toUpperCase()} ${config.url}`);
            this.logger.debug(`Headers: ${JSON.stringify(config.headers)}`);
            this.logger.debug(`Body: ${JSON.stringify(config.data)}`);
            return config;
        });
    }
    async getAccessToken() {
        if (this.accessToken && Date.now() < this.tokenExpiresAt - 60000) {
            return this.accessToken;
        }
        const body = new URLSearchParams({
            grant_type: 'client_credentials',
            client_id: process.env.FEDEX_CLIENT_ID,
            client_secret: process.env.FEDEX_CLIENT_SECRET,
        });
        try {
            const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${process.env.FEDEX_BASE_URL}/oauth/token`, body.toString(), {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            }));
            this.accessToken = data.access_token;
            this.tokenExpiresAt = Date.now() + data.expires_in * 1000;
            return this.accessToken;
        }
        catch (error) {
            throw new common_1.HttpException('Ошибка авторизации в FedEx API', common_1.HttpStatus.BAD_GATEWAY);
        }
    }
    async trackPackage(trackingNumberDto) {
        var _a;
        const token = await this.getAccessToken();
        try {
            const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${process.env.FEDEX_BASE_URL}/track/v1/trackingnumbers`, {
                "includeDetailedScans": true,
                "trackingInfo": [
                    {
                        "trackingNumberInfo": {
                            "trackingNumber": trackingNumberDto.trackingNumber
                        }
                    }
                ]
            }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                    'X-locale': 'en_US',
                },
            }));
            const order = await this.orderModel.findOneAndUpdate({ poNumber: trackingNumberDto.poNumber }, {
                shippmentData: data,
            });
            return order;
        }
        catch (error) {
            if (((_a = error.response) === null || _a === void 0 ? void 0 : _a.status) === 401) {
                this.accessToken = null;
            }
            throw new common_1.HttpException('Ошибка при запросе к FedEx', common_1.HttpStatus.BAD_REQUEST);
        }
    }
};
OrderService = OrderService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, mongoose_1.InjectModel)(order_schema_1.Order.name)),
    __param(2, (0, mongoose_1.InjectModel)(request_schema_1.Request.name)),
    __metadata("design:paramtypes", [axios_1.HttpService,
        mongoose_2.Model,
        mongoose_2.Model])
], OrderService);
exports.OrderService = OrderService;
//# sourceMappingURL=order.service.js.map