export interface ICouponData {
  idProduct: number;
  img: string;
  name: string;
  category: string;
  discount: number;
  active?: boolean;
}

export class Coupon {
  // 1. Propiedades privadas 
  private _idProduct!: number;
  private _img!: string;
  private _name!: string;
  private _category!: string;
  private _discount!: number;
  private _active!: boolean;

  // 2. Constructor: Asignando los datos automáticamente usando los setters como en el ejemplo
  constructor(data: ICouponData) {
    Object.assign(this, data);
    // Si active no viene, lo forzamos a true
    if (this._active === undefined) {
      this._active = true;
    }
  }

  // 3. Getters y Setters (Puentes para acceder a las variables privadas)

  public get idProduct(): number {
    return this._idProduct;
  }
  public set idProduct(value: number) {
    this._idProduct = value;
  }

  public get img(): string {
    return this._img;
  }
  public set img(value: string) {
    this._img = value;
  }

  public get name(): string {
    return this._name;
  }
  public set name(value: string) {
    this._name = value;
  }

  public get category(): string {
    return this._category;
  }
  public set category(value: string) {
    this._category = value;
  }

  public get discount(): number {
    return this._discount;
  }
  public set discount(value: number) {
    this._discount = value;
  }

  public get active(): boolean {
    return this._active;
  }
  public set active(value: boolean) {
    this._active = value;
  }

  // 4. Funciones de clase (Métodos útiles)

  // Compara si este cupón es igual a otro basándose en el ID
  isEqual(coupon: Coupon) {
    return this._idProduct === coupon._idProduct;
  }

  // Valida que el cupón tenga los datos mínimos necesarios
  isValid() {
    return !!(this._idProduct && this._name && this._discount && this._category);
  }

  // Convierte la clase de vuelta a un objeto plano (interface)
  toCouponData(): ICouponData {
    return {
      idProduct: this._idProduct,
      img: this._img,
      name: this._name,
      category: this._category,
      discount: this._discount,
      active: this._active
    } as ICouponData;
  }
}