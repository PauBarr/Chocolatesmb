from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import os

# --- Configuración de la aplicación Flask ---
app = Flask(__name__)

basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'database.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

CORS(app)
db = SQLAlchemy(app)

# --- Definición de modelos de la base de datos ---
class Producto(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(80), nullable=False)
    ingredientes_clave = db.Column(db.String(250))
    url_foto = db.Column(db.String(250))
    sin_lactosa = db.Column(db.Boolean, default=False)
    vegano = db.Column(db.Boolean, default=False)
    se_puede_congelar = db.Column(db.Boolean, default=False)
    rinde = db.Column(db.String(50))
    cuando_encargar = db.Column(db.String(100))
    categoria = db.Column(db.String(50)) # ¡NUEVO CAMPO DE CATEGORÍA!

    def to_dict(self):
        return {
            'id': self.id,
            'nombre': self.nombre,
            'ingredientes_clave': self.ingredientes_clave,
            'url_foto': self.url_foto,
            'sin_lactosa': self.sin_lactosa,
            'vegano': self.vegano,
            'se_puede_congelar': self.se_puede_congelar,
            'rinde': self.rinde,
            'cuando_encargar': self.cuando_encargar,
            'categoria': self.categoria # Añadimos la categoría al diccionario
        }

class Receta(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    titulo = db.Column(db.String(120), nullable=False)
    descripcion_corta = db.Column(db.String(250))
    contenido = db.Column(db.Text)
    url_foto = db.Column(db.String(250))

    def to_dict(self):
        return {
            'id': self.id,
            'titulo': self.titulo,
            'descripcion_corta': self.descripcion_corta,
            'contenido': self.contenido,
            'url_foto': self.url_foto
        }

# --- Rutas de la API ---
@app.route('/api/productos', methods=['GET'])
def get_productos():
    productos = Producto.query.all()
    return jsonify([p.to_dict() for p in productos])

@app.route('/api/recetas', methods=['GET'])
def get_recetas():
    recetas = Receta.query.all()
    return jsonify([r.to_dict() for r in recetas])

@app.route('/api/contacto', methods=['POST'])
def contactar():
    data = request.get_json()
    nombre = data.get('nombre')
    mensaje = data.get('mensaje')
    email = data.get('email')

    if not nombre or not mensaje:
        return jsonify({'error': 'Nombre y mensaje son requeridos'}), 400

    print(f"--- NUEVO MENSAJE DE CONTACTO ---")
    print(f"De: {nombre}")
    print(f"Email: {email if email else 'No proporcionado'}")
    print(f"Mensaje: {mensaje}")
    print(f"---------------------------------")

    return jsonify({'mensaje': 'Mensaje enviado con éxito. ¡Gracias por tu interés!'}), 200

@app.route('/api/newsletter', methods=['POST'])
def subscribe_newsletter():
    data = request.get_json()
    email = data.get('email')

    if not email:
        return jsonify({'error': 'Email es requerido'}), 400

    print(f"--- NUEVO SUSCRIPTOR ---")
    print(f"Email: {email}")
    print(f"------------------------")

    return jsonify({'mensaje': '¡Gracias por suscribirte al newsletter!'}), 200

# --- Punto de entrada para ejecutar la aplicación ---
if __name__ == '__main__':
    with app.app_context():
        db.create_all()

        if Producto.query.count() == 0:
            print("Agregando datos de prueba a la base de datos...")
            productos_iniciales = [
                Producto(
                    nombre="Tarta de Frutillas",
                    ingredientes_clave="Masa sin TACC, crema pastelera, frutillas frescas.",
                    url_foto="/imagenes/tarta_frutillas.jpg",
                    sin_lactosa=False, vegano=False, se_puede_congelar=False,
                    rinde="8 porciones", cuando_encargar="Con 48hs de anticipación",
                    categoria="tortas" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Brownie de Chocolate",
                    ingredientes_clave="Chocolate amargo, nueces.",
                    url_foto="/imagenes/brownie_chocolate.jpg",
                    sin_lactosa=True, vegano=False, se_puede_congelar=True,
                    rinde="12 unidades", cuando_encargar="Con 24hs de anticipación",
                    categoria="tortas" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Pan Casero Multisemilla",
                    ingredientes_clave="Harinas sin gluten, semillas de lino y chía.",
                    url_foto="/imagenes/pan_multisemilla.jpg",
                    sin_lactosa=True, vegano=True, se_puede_congelar=True,
                    rinde="1 unidad grande", cuando_encargar="Pedidos Lunes y Jueves",
                    categoria="panes_y_bizcochos" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Alfajores de Maicena",
                    ingredientes_clave="Dulce de leche, coco rallado.",
                    url_foto="/imagenes/alfajores_maicena.jpg",
                    sin_lactosa=False, vegano=False, se_puede_congelar=True,
                    rinde="Caja de 6 unidades", cuando_encargar="Con 24hs de anticipación",
                    categoria="galletitas" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Focaccia de Romero y Aceite",
                    ingredientes_clave="Aceite de oliva extra virgen, romero fresco.",
                    url_foto="/imagenes/focaccia_romero.jpg",
                    sin_lactosa=True, vegano=True, se_puede_congelar=True,
                    rinde="1 focaccia mediana", cuando_encargar="Con 24hs de anticipación",
                    categoria="pizzas_y_empanadas" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Muffins de Arándanos",
                    ingredientes_clave="Arándanos frescos, vainilla.",
                    url_foto="/imagenes/muffins_arandanos.jpg",
                    sin_lactosa=True, vegano=False, se_puede_congelar=True,
                    rinde="Caja de 4 unidades", cuando_encargar="Con 24hs de anticipación",
                    categoria="tortas" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Torta de Chocolate Húmeda",
                    ingredientes_clave="Chocolate 70% cacao, glaseado cremoso.",
                    url_foto="/imagenes/torta_chocolate.jpg",
                    sin_lactosa=True, vegano=False, se_puede_congelar=False,
                    rinde="10 porciones", cuando_encargar="Con 72hs de anticipación",
                    categoria="tortas" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Cookies de Chocolate Chip",
                    ingredientes_clave="Chips de chocolate semiamargo, vainilla.",
                    url_foto="/imagenes/cookies_chip.jpg",
                    sin_lactosa=False, vegano=False, se_puede_congelar=True,
                    rinde="Bolsa de 8 unidades", cuando_encargar="Con 24hs de anticipación",
                    categoria="galletitas" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Pan de Campo Integral",
                    ingredientes_clave="Harinas integrales sin gluten, masa madre.",
                    url_foto="/imagenes/pan_campo.jpg",
                    sin_lactosa=True, vegano=True, se_puede_congelar=True,
                    rinde="1 unidad grande", cuando_encargar="Pedidos Lunes y Miércoles",
                    categoria="panes_y_bizcochos" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Cupcakes de Vainilla",
                    ingredientes_clave="Crema de vainilla, sprinkles de colores.",
                    url_foto="/imagenes/cupcakes_vainilla.jpg",
                    sin_lactosa=False, vegano=False, se_puede_congelar=False,
                    rinde="Caja de 6 unidades", cuando_encargar="Con 48hs de anticipación",
                    categoria="tortas" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Pizza de Muzzarella",
                    ingredientes_clave="Masa sin TACC, muzzarella, tomate, orégano.",
                    url_foto="/imagenes/pizza_muzzarella.jpg",
                    sin_lactosa=False, vegano=False, se_puede_congelar=True,
                    rinde="8 porciones", cuando_encargar="Con 24hs de anticipación",
                    categoria="pizzas_y_empanadas" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Empanadas de Carne",
                    ingredientes_clave="Carne picada, cebolla, condimentos.",
                    url_foto="/imagenes/empanadas_carne.jpg",
                    sin_lactosa=True, vegano=False, se_puede_congelar=True,
                    rinde="Docena", cuando_encargar="Con 24hs de anticipación",
                    categoria="pizzas_y_empanadas" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Pan de Queso (Pão de Queijo)",
                    ingredientes_clave="Almidón de mandioca, queso.",
                    url_foto="/imagenes/pao_de_queijo.jpg",
                    sin_lactosa=False, vegano=False, se_puede_congelar=True,
                    rinde="Bolsa de 10 unidades", cuando_encargar="Con 24hs de anticipación",
                    categoria="panes_y_bizcochos" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Tarta de Verduras",
                    ingredientes_clave="Masa sin TACC, acelga, calabaza, queso.",
                    url_foto="/imagenes/tarta_verduras.jpg",
                    sin_lactosa=False, vegano=False, se_puede_congelar=True,
                    rinde="8 porciones", cuando_encargar="Con 48hs de anticipación",
                    categoria="platos_salados" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Budín de Limón y Semillas de Amapola",
                    ingredientes_clave="Limón fresco, semillas de amapola.",
                    url_foto="/imagenes/budin_limon.jpg",
                    sin_lactosa=True, vegano=False, se_puede_congelar=True,
                    rinde="1 budín mediano", cuando_encargar="Con 24hs de anticipación",
                    categoria="tortas" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Pan de Hamburguesa",
                    ingredientes_clave="Semillas de sésamo, esponjoso.",
                    url_foto="/imagenes/pan_hamburguesa.jpg",
                    sin_lactosa=True, vegano=True, se_puede_congelar=True,
                    rinde="Bolsa de 4 unidades", cuando_encargar="Con 24hs de anticipación",
                    categoria="panes_y_bizcochos" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Sopa Crema de Calabaza",
                    ingredientes_clave="Calabaza, jengibre, crema de coco.",
                    url_foto="/imagenes/sopa_calabaza.jpg",
                    sin_lactosa=True, vegano=True, se_puede_congelar=True,
                    rinde="500ml", cuando_encargar="Con 24hs de anticipación",
                    categoria="platos_salados" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Barritas de Cereal y Frutos Secos",
                    ingredientes_clave="Avena, miel, almendras, pasas.",
                    url_foto="/imagenes/barritas_cereal.jpg",
                    sin_lactosa=True, vegano=False, se_puede_congelar=False,
                    rinde="Caja de 6 unidades", cuando_encargar="Con 24hs de anticipación",
                    categoria="galletitas" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Pasta Frola",
                    ingredientes_clave="Dulce de membrillo casero.",
                    url_foto="/imagenes/pasta_frola.jpg",
                    sin_lactosa=False, vegano=False, se_puede_congelar=False,
                    rinde="8 porciones", cuando_encargar="Con 48hs de anticipación",
                    categoria="tortas" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Pan de Molde Blanco",
                    ingredientes_clave="Textura suave, ideal para sándwiches.",
                    url_foto="/imagenes/pan_molde.jpg",
                    sin_lactosa=True, vegano=True, se_puede_congelar=True,
                    rinde="1 unidad grande", cuando_encargar="Con 24hs de anticipación",
                    categoria="panes_y_bizcochos" # ¡CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Sorrentinos de Calabaza",
                    ingredientes_clave="Masa sin TACC, calabaza asada, ricota.",
                    url_foto="/imagenes/sorrentinos.jpg",
                    sin_lactosa=False, vegano=False, se_puede_congelar=True,
                    rinde="Paquete de 12 unidades", cuando_encargar="Con 48hs de anticipación",
                    categoria="pastas" # ¡NUEVA CATEGORÍA ASIGNADA!
                ),
                Producto(
                    nombre="Ñoquis de Papa",
                    ingredientes_clave="Papa natural, harina sin TACC.",
                    url_foto="/imagenes/noquis.jpg",
                    sin_lactosa=False, vegano=False, se_puede_congelar=True,
                    rinde="Paquete de 500g", cuando_encargar="Con 48hs de anticipación",
                    categoria="pastas" # ¡NUEVA CATEGORÍA ASIGNADA!
                ),
            ]
            db.session.add_all(productos_iniciales)

            # ... (tus recetas de prueba) ...
            recetas_iniciales = [
                Receta(
                    titulo="Galletitas de Avena y Plátano",
                    descripcion_corta="Una receta fácil y deliciosa, sin gluten ni azúcar refinada.",
                    contenido="""
                    **Ingredientes:**
                    - 2 plátanos maduros
                    - 1 taza de avena sin TACC
                    - 1/2 taza de pasas (opcional)
                    - Canela al gusto

                    **Instrucciones:**
                    1. Pisar los plátanos en un bowl.
                    2. Añadir la avena, pasas y canela. Mezclar bien.
                    3. Formar galletitas y colocar en una bandeja con papel de horno.
                    4. Hornear a 180°C por 15-20 minutos, o hasta que estén doradas.
                    """,
                    url_foto="/imagenes/galletas_avena.jpg"
                ),
                Receta(
                    titulo="Tips para la Cocina Sin TACC",
                    descripcion_corta="Consejos esenciales para evitar la contaminación cruzada en casa.",
                    contenido="""
                    La contaminación cruzada es la transferencia de gluten de un alimento con gluten a uno sin gluten. ¡Es vital evitarla!

                    **Consejos clave:**
                    1. **Utensilios separados:** Ten tostadoras, tablas de cortar, coladores y cucharas de madera exclusivos para alimentos sin gluten.
                    2. **Superficies limpias:** Limpia muy bien encimeras y mesas antes de preparar comida sin gluten.
                    3. **Almacenamiento:** Guarda los productos sin gluten en recipientes cerrados y en estantes superiores para evitar que caigan migas de productos con gluten.
                    """,
                    url_foto="/imagenes/cocina_segura.jpg"
                ),
            ]
            db.session.add_all(recetas_iniciales)
            db.session.commit()
            print("Datos de prueba agregados con éxito.")
        else:
            print("La base de datos ya contiene datos.")

    app.run(debug=True)