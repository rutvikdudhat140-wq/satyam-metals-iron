export interface Satyam3DState {
  explode: number;
  order: number;
  orbitY: number;
  orbitX: number;
  camZ: number;
  x: number;
  y: number;
  scale: number;
  bright: number;
  amber: number;
  spin: number;
}

export interface Satyam3DTweenProps extends Partial<Satyam3DState> {
  duration?: number;
  ease?: string;
  immediateRender?: boolean;
  [key: string]: unknown;
}

export const S: Satyam3DState = {
  explode: 0,
  order: 0,
  orbitY: 0,
  orbitX: 0.12,
  camZ: 8.6,
  x: 0,
  y: 0,
  scale: 1,
  bright: 0,
  amber: 0.35,
  spin: 1,
};

export const D: Satyam3DState = { ...S };

export const st = (o: Satyam3DTweenProps): Satyam3DTweenProps => ({
  ...D,
  ...o,
  immediateRender: false,
});
