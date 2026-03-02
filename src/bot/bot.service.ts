import { Injectable } from '@nestjs/common';
import { Start, Update, Ctx, Hears, On, Action } from 'nestjs-telegraf';
import { Context, Markup } from 'telegraf';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../schemas/user.schema';
import { Product } from '../schemas/product.schema';
import { Order } from '../schemas/order.schema';

@Update()
@Injectable()
export class BotService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(Product.name) private productModel: Model<Product>,
    @InjectModel(Order.name) private orderModel: Model<Order>,
  ) {}

  @Start()
  async start(@Ctx() ctx: Context) {
    const tgId = ctx.from?.id;
    if (!tgId) return;

    await this.userModel.findOneAndUpdate(
      { telegramId: tgId },
      { name: ctx.from.first_name },
      { upsert: true, returnDocument: 'after' }
    );

    await ctx.reply("Telefon raqamingizni yuboring:",
      Markup.keyboard([Markup.button.contactRequest("Telefon yuborish")])
        .resize()
        .oneTime()
    );
  }

  @On('contact')
  async contact(@Ctx() ctx: Context & { message: any }) {
    const tgId = ctx.from?.id;
    if (!tgId || !ctx.message?.contact) return;

    await this.userModel.updateOne(
      { telegramId: tgId },
      { phone: ctx.message.contact.phone_number }
    );

    await ctx.reply("Lokatsiya yuboring:",
      Markup.keyboard([Markup.button.locationRequest("Lokatsiya yuborish")])
        .resize()
        .oneTime()
    );
  }

  @On('location')
  async location(@Ctx() ctx: Context & { message: any }) {
    const tgId = ctx.from?.id;
    if (!tgId || !ctx.message?.location) return;

    await this.userModel.updateOne(
      { telegramId: tgId },
      { location: { lat: ctx.message.location.latitude, lng: ctx.message.location.longitude } }
    );

    await ctx.reply("Menyuni tanlang:",
      Markup.keyboard([["Ichimliklar"], ["Yeguliklar"], ["Shirinliklar"]]).resize()
    );
  }

  @Hears(/^(Ichimliklar|Yeguliklar|Shirinliklar)$/)
  async menu(@Ctx() ctx: Context & { message: any }) {
    let category: 'drink' | 'food' | 'dessert';
    switch(ctx.message.text) {
      case "Ichimliklar": category = "drink"; break;
      case "Yeguliklar": category = "food"; break;
      case "Shirinliklar": category = "dessert"; break;
      default: return;
    }

    const products = await this.productModel.find({ category });

    if (products.length === 0) {
      await ctx.reply("Hozircha mahsulotlar mavjud emas");
      return;
    }

    for (const p of products) {
      await ctx.replyWithPhoto(p.image, {
        caption: `${p.name}\nNarxi: ${p.price} so'm\n${p.description}`,
        reply_markup: {
          inline_keyboard: [
            [{ text: "Buyurtma berish", callback_data: `order_${p._id}` }]
          ]
        }
      });
    }
  }

  @Action(/order_(.+)/)
  async order(@Ctx() ctx: Context & { match: RegExpExecArray }) {
    const tgId = ctx.from?.id;
    if (!tgId || !ctx.match) return;

    const productId = ctx.match[1];

    await this.orderModel.create({ user: tgId, product: productId });

    await ctx.answerCbQuery("Buyurtma qabul qilindi");
  }
}