import React from 'react';
import {
    Card,
    CardContent,
    CardHeader,
    Typography,
    Grid,
    Box,
    Chip,
    Divider,
    Stack,
    Paper,
    Tooltip,
    IconButton
} from '@mui/material';
import {
    Info as InfoIcon,
    Home as HomeIcon,
    AttachMoney as MoneyIcon,
    Elevator as FloorIcon,
    CalendarToday as YearIcon,
    Balcony as BalconyIcon,
    DirectionsWalk as WalkIcon,
    CurrencyRuble
} from '@mui/icons-material';

export const ParamsCard = ({ params }) => {
    const formatValue = (value) => {
        if (value === null || value === undefined) return 'Не указано';
        if (Array.isArray(value)) return value.join(', ');
        if (typeof value === 'boolean') return value ? 'Да' : 'Нет';
        return value;
    };

    const getIconForField = (fieldName) => {
        const icons = {
            min_price: <MoneyIcon fontSize="small" />,
            max_price: <MoneyIcon fontSize="small" />,
            min_floor: <FloorIcon fontSize="small" />,
            max_floor: <FloorIcon fontSize="small" />,
            min_house_year: <YearIcon fontSize="small" />,
            max_house_year: <YearIcon fontSize="small" />,
            min_balconies: <BalconyIcon fontSize="small" />,
            metro_foot_minute: <WalkIcon fontSize="small" />,
            is_by_homeowner: <HomeIcon fontSize="small" />
        };
        return icons[fieldName] || null;
    };

    const getLabel = (fieldName) => {
        const labels = {
            min_price: 'Мин. цена',
            max_price: 'Макс. цена',
            min_floor: 'Мин. этаж',
            max_floor: 'Макс. этаж',
            min_house_year: 'Мин. год постройки',
            max_house_year: 'Макс. год постройки',
            min_total_floor: 'Мин. этажей в доме',
            max_total_floor: 'Макс. этажей в доме',
            min_balconies: 'Мин. балконов',
            metro_foot_minute: 'До метро (мин. пешком)',
            is_by_homeowner: 'От собственника',
            house_material_type: 'Материал дома',
            have_loggia: 'Наличие лоджии',
            metro_station: 'Станция метро',
            rooms: 'Количество комнат',
            name: 'Название',
            description: 'Описание'
        };
        return labels[fieldName] || fieldName;
    };

    const shouldDisplay = (value) => {
        return value !== null && value !== undefined && value !== '' &&
            !(Array.isArray(value) && value.length === 0);
    };

    return (
        <Card elevation={2}>
            <CardHeader
                title={
                    <Box display="flex" alignItems="center" gap={1}>
                        <Typography variant="h6" fontWeight="bold">
                            {'Параметры поиска'}
                        </Typography>
                        <Tooltip title={params.description || ''}>
                            <IconButton size="small">
                                <InfoIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </Box>
                }
                action={
                    <Chip
                        label={params.is_by_homeowner ? 'От собственника' : 'Все варианты'}
                        color={params.is_by_homeowner ? 'success' : 'default'}
                        size="small"
                    />
                }
            />

            <Divider />

            <CardContent>
                <Grid container spacing={3}>
                    {/* Блок цены */}
                    {(shouldDisplay(params.min_price) || shouldDisplay(params.max_price)) && (
                        <Grid item xs={12}>
                            <Paper variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
                                <Typography variant="subtitle2" color="primary" gutterBottom>
                                    <CurrencyRuble sx={{ mr: 1, verticalAlign: 'middle' }} />
                                    Бюджет
                                </Typography>
                                <Box display="flex" gap={2} flexWrap="wrap">
                                    {shouldDisplay(params.min_price) && (
                                        <Chip
                                            label={`От ${formatValue(params.min_price)} ₽`}
                                            variant="outlined"
                                            color="primary"
                                        />
                                    )}
                                    {shouldDisplay(params.max_price) && (
                                        <Chip
                                            label={`До ${formatValue(params.max_price)} ₽`}
                                            variant="outlined"
                                            color="primary"
                                        />
                                    )}
                                </Box>
                            </Paper>
                        </Grid>
                    )}

                    {/* Блок комнат */}
                    {shouldDisplay(params.rooms) && (
                        <Grid item xs={12}>
                            <Paper variant="outlined" sx={{ p: 2 }}>
                                <Typography variant="subtitle2" gutterBottom>
                                    Количество комнат
                                </Typography>
                                <Stack direction="row" spacing={1} flexWrap="wrap">
                                    {params.rooms.map((room, index) => (
                                        <Chip
                                            key={index}
                                            label={room === 'all' ? 'Все варианты' : `${room} комн.`}
                                            color="primary"
                                            size="small"
                                        />
                                    ))}
                                </Stack>
                            </Paper>
                        </Grid>
                    )}

                    {/* Основные параметры в две колонки */}
                    <Grid item xs={12}>
                        <Grid container spacing={2} sx={{ px: 1 }}>
                            {/* Левая колонка */}
                            <Grid item xs={12} md={6}>
                                <Stack spacing={2}>
                                    {[
                                        'min_floor', 'max_floor',
                                        'min_total_floor', 'max_total_floor',
                                        'house_material_type', 'have_loggia'
                                    ].map(field => shouldDisplay(params[field]) && (
                                        <Box key={field} display="flex" sx={{ gap: 2 }}>
                                            <Typography variant="body2" color="text.secondary">
                                                {getLabel(field)}:
                                            </Typography>
                                            <Typography variant="body2" fontWeight="medium">
                                                {getIconForField(field)}
                                                <Box component="span" ml={1}>
                                                    {formatValue(params[field])}
                                                </Box>
                                            </Typography>
                                        </Box>
                                    ))}
                                </Stack>
                            </Grid>

                            {/* Правая колонка */}
                            <Grid item xs={12} md={6}>
                                <Stack spacing={2}>
                                    {[
                                        'min_house_year', 'max_house_year',
                                        'min_balconies', 'metro_foot_minute'
                                    ].map(field => shouldDisplay(params[field]) && (
                                        <Box key={field} display="flex" sx={{ gap: 2 }}>
                                            <Typography variant="body2" color="text.secondary">
                                                {getLabel(field)}:
                                            </Typography>
                                            <Typography variant="body2" fontWeight="medium">
                                                {getIconForField(field)}
                                                <Box component="span" ml={1}>
                                                    {formatValue(params[field])}
                                                </Box>
                                            </Typography>
                                        </Box>
                                    ))}

                                    {shouldDisplay(params.metro_station) && (
                                        <Box display="flex" sx={{ gap: 1 }}>
                                            <Typography variant="body2" color="text.secondary">
                                                Метро:
                                            </Typography>
                                            <Chip
                                                label={params.metro_station}
                                                size="small"
                                                color="secondary"
                                            />
                                        </Box>
                                    )}
                                </Stack>
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    );
};