import React from 'react';
import {
    Container,
    Box,
    Typography,
    TextField,
    Button,
    Paper,
    Grid,
    Card,
    CardContent,
    CardHeader,
    Divider,
    Stepper,
    Step,
    StepLabel,
    Chip,
    MenuItem,
    FormControl,
    InputLabel,
    Select,
    Switch,
    FormControlLabel,
    Slider,
    IconButton,
    Tooltip,
    Alert,
    Autocomplete,
    Stack
} from '@mui/material';
import {
    AddCircle,
    RemoveCircle,
    Info,
    Home,
    AttachMoney,
    Elevator,
    CalendarToday,
    Balcony,
    DirectionsWalk,
    LocationOn,
    Description,
    Title
} from '@mui/icons-material';
import { Formik, Form, Field, FieldArray } from 'formik';
import * as Yup from 'yup';

export const TaskForm = ({ onSubmit }) => {
    const [activeStep, setActiveStep] = React.useState(0);

    // Валидационная схема
    const validationSchema = Yup.object({
        name: Yup.string()
            .required('Название обязательно')
            .min(3, 'Минимум 3 символа')
            .max(100, 'Максимум 100 символов'),

        description: Yup.string()
            .max(500, 'Максимум 500 символов').nullable(),

        search_params: Yup.object({
            rooms: Yup.array()
                .min(1, 'Выберите хотя бы один вариант')
                .required('Обязательное поле'),

            is_by_homeowner: Yup.boolean(),
            have_loggia: Yup.boolean(),

            min_price: Yup.number()
                .min(0, 'Минимум 0')
                .typeError('Должно быть числом'),

            max_price: Yup.number()
                .min(0, 'Минимум 0')
                .typeError('Должно быть числом')
                .test(
                    'greater-than-min',
                    'Должно быть больше минимальной цены',
                    function (value) {
                        const { min_price } = this.parent;
                        if (!value || !min_price) return true;
                        return value >= min_price;
                    }
                ),

            min_balconies: Yup.number()
                .min(0, 'Минимум 0')
                .max(10, 'Максимум 10'),

            min_house_year: Yup.number()
                .min(1500, 'Минимум 1500')
                .max(2030, 'Максимум 2030'),

            max_house_year: Yup.number()
                .min(1500, 'Минимум 1500')
                .max(2030, 'Максимум 2030')
                .when('min_house_year', (minYear, schema) => {
                    return minYear ? schema.min(minYear, 'Не может быть меньше минимального года') : schema;
                }),

            min_floor: Yup.number()
                .min(0, 'Минимум 0')
                .max(100, 'Максимум 100'),

            max_floor: Yup.number()
                .min(0, 'Минимум 0')
                .max(100, 'Максимум 100')
                .when('min_floor', (minFloor, schema) => {
                    return minFloor ? schema.min(minFloor, 'Не может быть меньше минимального этажа') : schema;
                }),

            min_total_floor: Yup.number()
                .min(0, 'Минимум 0')
                .max(100, 'Максимум 100'),

            max_total_floor: Yup.number()
                .min(0, 'Минимум 0')
                .max(100, 'Максимум 100')
                .when('min_total_floor', (minTotalFloor, schema) => {
                    return minTotalFloor ? schema.min(minTotalFloor, 'Не может быть меньше минимального количества этажей') : schema;
                }),

            house_material_type: Yup.number()
                .min(0, 'Выберите материал дома')
                .max(5, 'Неверный тип материала'),

            metro_station: Yup.string().nullable(),

            metro_foot_minute: Yup.number()
                .min(0, 'Минимум 0')
                .max(60, 'Максимум 60 минут'),
        })
    });

    // Начальные значения
    const defaultValues = {
        name: "",
        description: null,
        search_params: {
            rooms: ["all"],
            is_by_homeowner: false,
            min_price: 0,
            max_price: 0,
            min_balconies: 0,
            have_loggia: false,
            min_house_year: 1990,
            max_house_year: 2030,
            min_floor: 0,
            max_floor: 0,
            min_total_floor: 0,
            max_total_floor: 0,
            house_material_type: 0,
            metro_station: null,
            metro_foot_minute: 0
        }
    };

    // Опции для выбора
    const roomOptions = [
        { value: 'all', label: 'Все варианты' },
        { value: 'studio', label: 'Студия' },
        { value: 1, label: '1 комната' },
        { value: 2, label: '2 комнаты' },
        { value: 3, label: '3 комнаты' },
        { value: 4, label: '4 комнаты' },
        { value: 5, label: '5+ комнат' }
    ];

    const materialOptions = [
        { value: 0, label: 'Любой' },
        { value: 1, label: 'Кирпичный' },
        { value: 2, label: 'Панельный' },
        { value: 3, label: 'Монолитный' },
        { value: 4, label: 'Блочный' },
        { value: 5, label: 'Деревянный' }
    ];

    // Станции метро (можно вынести в отдельный файл)
    const metroStations = [
        'Девяткино',
        'Гражданский проспект',
        'Академическая',
        'Политехническая',
        'Площадь Мужества',
        'Лесная',
        'Выборгская',
        'Площадь Ленина',
        'Чернышевская',
        'Площадь Восстания',
        'Владимирская',
        'Пушкинская',
        'Технологический институт',
        'Балтийская',
        'Нарвская',
        'Кировский завод',
        'Автово'
    ];

    const steps = ['Основные данные', 'Параметры поиска', 'Дополнительно'];

    const handleNext = () => { console.log(activeStep); setActiveStep((prev) => prev + 1); }
    const handleBack = () => setActiveStep((prev) => prev - 1);

    return (
        <Container maxWidth="lg">
            <Typography variant="h4" gutterBottom fontWeight="bold">
                Создать новую задачу поиска
            </Typography>

            <Typography variant="body1" color="text.secondary" paragraph>
                Заполните параметры для автоматического поиска выгодных предложений
            </Typography>

            <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                {steps.map((label) => (
                    <Step key={label}>
                        <StepLabel>{label}</StepLabel>
                    </Step>
                ))}
            </Stepper>

            <Formik
                initialValues={defaultValues}
                validationSchema={validationSchema}
                onSubmit={(values, { setSubmitting }) => {
                    console.log(values)
                    onSubmit(values);
                    setSubmitting(false);
                }}
            >
                {({ values, errors, touched, handleChange, setFieldValue, isSubmitting, handleSubmit }) => (
                    <Form>
                        {activeStep === 0 && (
                            <Grid container spacing={3}>
                                <Grid item xs={12}>
                                    <Card variant="outlined">
                                        <CardHeader
                                            title="Основная информация"
                                            avatar={<Title color="primary" />}
                                        />
                                        <CardContent>
                                            <Grid container spacing={3}>
                                                <Grid item xs={12}>
                                                    <Field
                                                        as={TextField}
                                                        fullWidth
                                                        name="name"
                                                        label="Название задачи"
                                                        placeholder="Например: Квартира в центре до 5 млн"
                                                        error={touched.name && Boolean(errors.name)}
                                                        helperText={touched.name && errors.name}
                                                        InputProps={{
                                                            startAdornment: (
                                                                <Tooltip title="Дайте задаче понятное название">
                                                                    <Info sx={{ mr: 1, color: 'action.active' }} />
                                                                </Tooltip>
                                                            )
                                                        }}
                                                    />
                                                </Grid>

                                                <Grid item xs={12}>
                                                    <Field
                                                        as={TextField}
                                                        fullWidth
                                                        name="description"
                                                        label="Описание"
                                                        multiline
                                                        rows={4}
                                                        placeholder="Опишите что вы ищете, особые требования..."
                                                        error={touched.description && Boolean(errors.description)}
                                                        helperText={touched.description && errors.description}
                                                        InputProps={{
                                                            startAdornment: (
                                                                <Description sx={{ mr: 1, color: 'action.active', alignSelf: 'flex-start', mt: 1 }} />
                                                            )
                                                        }}
                                                    />
                                                </Grid>
                                            </Grid>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            </Grid>
                        )}

                        {activeStep === 1 && (
                            <Grid container spacing={3}>
                                <Grid item xs={12} md={6}>
                                    <Card variant="outlined" sx={{ height: '100%' }}>
                                        <CardHeader
                                            title="Критерии квартиры"
                                            avatar={<Home color="primary" />}
                                        />
                                        <CardContent>
                                            <Stack spacing={3}>
                                                {/* Количество комнат */}
                                                <div>
                                                    <Typography variant="subtitle2" gutterBottom>
                                                        Количество комнат
                                                    </Typography>
                                                    <FieldArray name="search_params.rooms">
                                                        {({ push, remove }) => (
                                                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                                                {roomOptions.map((option) => {
                                                                    const isSelected = values.search_params.rooms.includes(option.value);
                                                                    return (
                                                                        <Chip
                                                                            key={option.value}
                                                                            label={option.label}
                                                                            color={isSelected ? "primary" : "default"}
                                                                            variant={isSelected ? "filled" : "outlined"}
                                                                            onClick={() => {
                                                                                if (isSelected) {
                                                                                    remove(values.search_params.rooms.indexOf(option.value));
                                                                                } else {
                                                                                    push(option.value);
                                                                                }
                                                                            }}
                                                                            icon={<Home fontSize="small" />}
                                                                        />
                                                                    );
                                                                })}
                                                            </Box>
                                                        )}
                                                    </FieldArray>
                                                    {errors.search_params?.rooms && touched.search_params?.rooms && (
                                                        <Typography color="error" variant="caption">
                                                            {errors.search_params.rooms}
                                                        </Typography>
                                                    )}
                                                </div>

                                                {/* Тип собственности */}
                                                <div>
                                                    <FormControlLabel
                                                        control={
                                                            <Field
                                                                as={Switch}
                                                                type="checkbox"
                                                                name="search_params.is_by_homeowner"
                                                                checked={values.search_params.is_by_homeowner}
                                                            />
                                                        }
                                                        label={
                                                            <Box display="flex" alignItems="center" gap={1}>
                                                                <Tooltip title="Искать только объявления от собственников">
                                                                    <Info fontSize="small" />
                                                                </Tooltip>
                                                                <span>Только от собственников</span>
                                                            </Box>
                                                        }
                                                    />
                                                </div>

                                                {/* Лоджия */}
                                                <div>
                                                    <FormControlLabel
                                                        control={
                                                            <Field
                                                                as={Switch}
                                                                type="checkbox"
                                                                name="search_params.have_loggia"
                                                                checked={values.search_params.have_loggia}
                                                            />
                                                        }
                                                        label={
                                                            <Box display="flex" alignItems="center" gap={1}>
                                                                <Balcony fontSize="small" />
                                                                <span>Наличие лоджии/балкона</span>
                                                            </Box>
                                                        }
                                                    />
                                                </div>

                                                {/* Балконы */}
                                                <div>
                                                    <Typography variant="subtitle2" gutterBottom>
                                                        Минимальное количество балконов
                                                    </Typography>
                                                    <Box display="flex" alignItems="center" gap={2}>
                                                        <Balcony color="action" />
                                                        <Slider
                                                            value={values.search_params.min_balconies}
                                                            onChange={(e, value) => setFieldValue('search_params.min_balconies', value)}
                                                            min={0}
                                                            max={5}
                                                            marks
                                                            valueLabelDisplay="auto"
                                                            sx={{ flex: 1 }}
                                                        />
                                                        <Chip label={values.search_params.min_balconies} size="small" />
                                                    </Box>
                                                </div>
                                            </Stack>
                                        </CardContent>
                                    </Card>
                                </Grid>

                                <Grid item xs={12} md={6}>
                                    <Card variant="outlined" sx={{ height: '100%' }}>
                                        <CardHeader
                                            title="Финансы"
                                            avatar={<AttachMoney color="primary" />}
                                        />
                                        <CardContent>
                                            <Stack spacing={3}>
                                                {/* Ценовой диапазон */}
                                                <div>
                                                    <Typography variant="subtitle2" gutterBottom>
                                                        Бюджет (₽)
                                                    </Typography>
                                                    <Grid container spacing={2}>
                                                        <Grid item xs={6}>
                                                            <Field
                                                                as={TextField}
                                                                fullWidth
                                                                name="search_params.min_price"
                                                                label="Минимальная цена"
                                                                type="number"
                                                                InputProps={{
                                                                    startAdornment: '₽',
                                                                    inputProps: { min: 0 }
                                                                }}
                                                                error={touched.search_params?.min_price && Boolean(errors.search_params?.min_price)}
                                                                helperText={touched.search_params?.min_price && errors.search_params?.min_price}
                                                            />
                                                        </Grid>
                                                        <Grid item xs={6}>
                                                            <Field
                                                                as={TextField}
                                                                fullWidth
                                                                name="search_params.max_price"
                                                                label="Максимальная цена"
                                                                type="number"
                                                                InputProps={{
                                                                    startAdornment: '₽',
                                                                    inputProps: { min: 0 }
                                                                }}
                                                                error={touched.search_params?.max_price && Boolean(errors.search_params?.max_price)}
                                                                helperText={touched.search_params?.max_price && errors.search_params?.max_price}
                                                            />
                                                        </Grid>
                                                    </Grid>
                                                </div>

                                                {/* Год постройки */}
                                                <div>
                                                    <Typography variant="subtitle2" gutterBottom>
                                                        Год постройки дома
                                                    </Typography>
                                                    <Box display="flex" alignItems="center" gap={2} mb={2}>
                                                        <CalendarToday color="action" />
                                                        <Slider
                                                            value={[values.search_params.min_house_year, values.search_params.max_house_year]}
                                                            onChange={(e, value) => {
                                                                setFieldValue('search_params.min_house_year', value[0]);
                                                                setFieldValue('search_params.max_house_year', value[1]);
                                                            }}
                                                            min={1500}
                                                            max={2030}
                                                            valueLabelDisplay="auto"
                                                            sx={{ flex: 1 }}
                                                        />
                                                    </Box>
                                                    <Box display="flex" justifyContent="space-between">
                                                        <Chip
                                                            label={`От ${values.search_params.min_house_year}`}
                                                            size="small"
                                                            variant="outlined"
                                                        />
                                                        <Chip
                                                            label={`До ${values.search_params.max_house_year}`}
                                                            size="small"
                                                            variant="outlined"
                                                        />
                                                    </Box>
                                                </div>
                                            </Stack>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            </Grid>
                        )}

                        {activeStep === 2 && (
                            <Grid container spacing={3}>
                                <Grid item xs={12} md={6}>
                                    <Card variant="outlined">
                                        <CardHeader
                                            title="Характеристики дома"
                                            avatar={<Home color="primary" />}
                                        />
                                        <CardContent>
                                            <Stack spacing={3}>
                                                {/* Этаж */}
                                                <div>
                                                    <Typography variant="subtitle2" gutterBottom>
                                                        Этаж квартиры
                                                    </Typography>
                                                    <Box display="flex" alignItems="center" gap={2} mb={1}>
                                                        <Elevator color="action" />
                                                        <Slider
                                                            value={[values.search_params.min_floor, values.search_params.max_floor]}
                                                            onChange={(e, value) => {
                                                                setFieldValue('search_params.min_floor', value[0]);
                                                                setFieldValue('search_params.max_floor', value[1]);
                                                            }}
                                                            min={0}
                                                            max={100}
                                                            valueLabelDisplay="auto"
                                                            sx={{ flex: 1 }}
                                                        />
                                                    </Box>
                                                    <Box display="flex" justifyContent="space-between">
                                                        <TextField
                                                            size="small"
                                                            label="Мин этаж"
                                                            type="number"
                                                            value={values.search_params.min_floor}
                                                            onChange={(e) => setFieldValue('search_params.min_floor', parseInt(e.target.value) || 0)}
                                                            sx={{ width: 120 }}
                                                        />
                                                        <TextField
                                                            size="small"
                                                            label="Макс этаж"
                                                            type="number"
                                                            value={values.search_params.max_floor}
                                                            onChange={(e) => setFieldValue('search_params.max_floor', parseInt(e.target.value) || 0)}
                                                            sx={{ width: 120 }}
                                                        />
                                                    </Box>
                                                </div>

                                                {/* Этажность дома */}
                                                <div>
                                                    <Typography variant="subtitle2" gutterBottom>
                                                        Этажность дома
                                                    </Typography>
                                                    <Box display="flex" justifyContent="space-between">
                                                        <TextField
                                                            size="small"
                                                            label="Мин этажей"
                                                            type="number"
                                                            value={values.search_params.min_total_floor}
                                                            onChange={(e) => setFieldValue('search_params.min_total_floor', parseInt(e.target.value) || 0)}
                                                            sx={{ width: 120 }}
                                                        />
                                                        <TextField
                                                            size="small"
                                                            label="Макс этажей"
                                                            type="number"
                                                            value={values.search_params.max_total_floor}
                                                            onChange={(e) => setFieldValue('search_params.max_total_floor', parseInt(e.target.value) || 0)}
                                                            sx={{ width: 120 }}
                                                        />
                                                    </Box>
                                                </div>

                                                {/* Материал дома */}
                                                <div>
                                                    <FormControl fullWidth>
                                                        <InputLabel>Материал дома</InputLabel>
                                                        <Field
                                                            as={Select}
                                                            name="search_params.house_material_type"
                                                            label="Материал дома"
                                                        >
                                                            {materialOptions.map((option) => (
                                                                <MenuItem key={option.value} value={option.value}>
                                                                    {option.label}
                                                                </MenuItem>
                                                            ))}
                                                        </Field>
                                                    </FormControl>
                                                </div>
                                            </Stack>
                                        </CardContent>
                                    </Card>
                                </Grid>

                                <Grid item xs={12} md={6}>
                                    <Card variant="outlined">
                                        <CardHeader
                                            title="Расположение"
                                            avatar={<LocationOn color="primary" />}
                                        />
                                        <CardContent>
                                            <Stack spacing={3}>
                                                {/* Станция метро */}
                                                <div>
                                                    <Typography variant="subtitle2" gutterBottom>
                                                        Станция метро
                                                    </Typography>
                                                    <Autocomplete
                                                        freeSolo
                                                        options={metroStations}
                                                        value={values.search_params?.metro_station ?? ""}
                                                        onChange={(e, value) => setFieldValue('search_params.metro_station', value)}
                                                        renderInput={(params) => (
                                                            <TextField
                                                                {...params}
                                                                label="Выберите станцию"
                                                                InputProps={{
                                                                    ...params.InputProps,
                                                                    startAdornment: (
                                                                        <>
                                                                            <DirectionsWalk sx={{ mr: 1, color: 'action.active' }} />
                                                                            {params.InputProps.startAdornment}
                                                                        </>
                                                                    )
                                                                }}
                                                            />
                                                        )}
                                                    />
                                                </div>

                                                {/* Время до метро */}
                                                <div>
                                                    <Typography variant="subtitle2" gutterBottom>
                                                        Время до метро пешком (минут)
                                                    </Typography>
                                                    <Box display="flex" alignItems="center" gap={2}>
                                                        <DirectionsWalk color="action" />
                                                        <Slider
                                                            value={values.search_params.metro_foot_minute}
                                                            onChange={(e, value) => setFieldValue('search_params.metro_foot_minute', value)}
                                                            min={0}
                                                            max={60}
                                                            marks={[
                                                                { value: 0, label: '0' },
                                                                { value: 15, label: '15' },
                                                                { value: 30, label: '30' },
                                                                { value: 45, label: '45' },
                                                                { value: 60, label: '60' }
                                                            ]}
                                                            valueLabelDisplay="auto"
                                                            sx={{ flex: 1 }}
                                                        />
                                                        <Chip
                                                            label={`${values.search_params.metro_foot_minute} мин`}
                                                            size="small"
                                                        />
                                                    </Box>
                                                </div>

                                                {/* Предупреждение о пустых полях */}
                                                {Object.values(values.search_params).filter(v => !v || (Array.isArray(v) && v.length === 0)).length > 0 && (
                                                    <Alert severity="info" icon={<Info />}>
                                                        Некоторые параметры не заполнены. Поиск будет осуществляться по всем доступным вариантам.
                                                    </Alert>
                                                )}
                                            </Stack>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            </Grid>
                        )}

                        {/* Кнопки навигации */}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                            <Button
                                disabled={activeStep === 0}
                                onClick={handleBack}
                                variant="outlined"
                            >
                                Назад
                            </Button>

                            <Box sx={{ display: 'flex', gap: 2 }}>
                                {activeStep === steps.length - 1 ? (
                                    <>
                                        <Button
                                            variant="contained"
                                            disabled={isSubmitting}
                                            size="large"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                handleSubmit();
                                            }}
                                        >
                                            {isSubmitting ? 'Создание...' : 'Создать задачу'}
                                        </Button>
                                    </>
                                ) : (
                                    <Button
                                        variant="contained"
                                        onClick={handleNext}
                                        type="button"
                                    >
                                        Далее
                                    </Button>
                                )}
                            </Box>
                        </Box>
                    </Form>
                )}
            </Formik>
        </Container>
    );
};
