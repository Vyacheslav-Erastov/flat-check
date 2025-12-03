import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardActions,
  CardMedia,
  Typography,
  Box,
  Chip,
  Button,
  Stack,
  Divider,
  Grid,
  Rating,
  IconButton,
  Tooltip,
  Paper,
  Avatar,
  Badge
} from '@mui/material';
import {
  LocationOn,
  SquareFoot,
  Hotel,
  Whatshot,
  TrendingUp,
  Share,
  Favorite,
  CompareArrows,
  DirectionsWalk,
  Home,
  BusinessCenter,
  VerifiedUser,
  ArrowForward,
  MonetizationOn,
  CalendarToday,
} from '@mui/icons-material';

export const AdvertisementCard = ({ advertisement }) => {
  const {
    accommodation_type,
    street,
    floor,
    house_number,
    floors_count,
    underground,
    author_type,
    rooms_count,
    task_id,
    author,
    total_meters,
    verdict,
    url,
    price_per_month,
    predicted_price,
    location,
    commissions,
    id,
    deal_type,
    district
  } = advertisement;

  // Расчет выгоды
  const profitPercentage = Math.round(((predicted_price - price_per_month) / predicted_price) * 100);
  const savings = predicted_price - price_per_month;

  // Цвет вердикта
  const getVerdictColor = (verdict) => {
    const colors = {
      'Очень выгодно': 'success',
      'Выгодно': 'warning',
      'Норм': 'info',
      'Невыгодно': 'error'
    };
    return colors[verdict] || 'default';
  };

  // Иконка типа автора
  const getAuthorIcon = (type) => {
    const icons = {
      'real_estate_agent': <BusinessCenter />,
      'owner': <Home />,
      'agency': <BusinessCenter />
    };
    return icons[type] || <VerifiedUser />;
  };

  // Форматирование цены
  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
  };

  return (
    <Card
      elevation={3}
      sx={{
        maxWidth: 800,
        mx: 'auto',
        mt: 3,
        borderRadius: 3,
        overflow: 'visible',
        position: 'relative'
      }}
    >
      {/* Бейдж выгоды */}
      <Box
        sx={{
          position: 'absolute',
          top: -12,
          right: 20,
          zIndex: 1
        }}
      >
        <Chip
          label={`Выгода ${profitPercentage}%`}
          color="success"
          size="small"
          icon={<TrendingUp fontSize="small" />}
          sx={{
            fontWeight: 'bold',
            boxShadow: 2,
            fontSize: '0.8rem'
          }}
        />
      </Box>

      <CardHeader
        avatar={
          <Badge
            overlap="circular"
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            badgeContent={
              <Tooltip title={author_type === 'real_estate_agent' ? 'Агент недвижимости' : 'Собственник'}>
                <Avatar sx={{ width: 24, height: 24, border: '2px solid white' }}>
                  {getAuthorIcon(author_type)}
                </Avatar>
              </Tooltip>
            }
          >
            <Avatar sx={{ bgcolor: 'primary.main' }}>
              {author.charAt(0)}
            </Avatar>
          </Badge>
        }
        // action={
        //   <Stack direction="row" spacing={1}>
        //     <IconButton size="small">
        //       <Favorite fontSize="small" />
        //     </IconButton>
        //     <IconButton size="small">
        //       <Share fontSize="small" />
        //     </IconButton>
        //     <IconButton size="small">
        //       <CompareArrows fontSize="small" />
        //     </IconButton>
        //   </Stack>
        // }
        title={
          <Typography variant="h6" fontWeight="bold">
            {rooms_count === 0 ? 'Студия' : `${rooms_count}-комн. ${accommodation_type === 'flat' ? 'квартира' : 'апартаменты'}`}
          </Typography>
        }
        subheader={
          <Box>
            <Typography variant="body2" color="text.secondary">
              {district}, {location}
            </Typography>
            {/* <Typography variant="caption" color="text.secondary">
              ID: {id.slice(0, 8)}...
            </Typography> */}
          </Box>
        }
      />

      <CardContent>
        <Grid container spacing={3}>
          {/* Левая колонка - Основная информация */}
          <Grid item xs={12} md={8}>
            <Stack spacing={2}>
              {/* Адрес */}
              <Box display="flex" alignItems="center" gap={1}>
                <LocationOn color="primary" />
                <Typography variant="body1" fontWeight="medium">
                  {street}, {house_number}
                </Typography>
              </Box>

              {/* Метро */}
              <Box display="flex" alignItems="center" gap={1}>
                <DirectionsWalk color="action" />
                <Chip
                  label={underground}
                  size="small"
                  variant="outlined"
                  sx={{ borderRadius: 1 }}
                />
                <Typography variant="body2" color="text.secondary">
                  район: {district}
                </Typography>
              </Box>

              {/* Цена и выгода */}
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  bgcolor: 'success.light',
                  borderColor: 'success.main',
                  borderRadius: 2
                }}
              >
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary">
                      Текущая цена
                    </Typography>
                    <Typography variant="h4" color="primary" fontWeight="bold">
                      {formatPrice(price_per_month)}
                      <Typography component="span" variant="body2" color="text.secondary">
                        /мес
                      </Typography>
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary">
                      Рыночная цена
                    </Typography>
                    <Typography variant="h6" color="text.secondary">
                      {formatPrice(predicted_price)}
                    </Typography>
                    <Typography variant="body2" color="success.dark" fontWeight="bold">
                      Экономия: {formatPrice(savings)}
                    </Typography>
                  </Grid>
                </Grid>
              </Paper>

              {/* Характеристики */}
              <Grid container spacing={2}>
                <Grid item xs={4}>
                  <Paper variant="outlined" sx={{ p: 1.5, textAlign: 'center', borderRadius: 2 }}>
                    <SquareFoot color="action" />
                    <Typography variant="h6">{total_meters} м²</Typography>
                    <Typography variant="caption" color="text.secondary">
                      Площадь
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={4}>
                  <Paper variant="outlined" sx={{ p: 1.5, textAlign: 'center', borderRadius: 2 }}>
                    <Hotel color="action" />
                    <Typography variant="h6">
                      {floor}/{floors_count}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Этаж
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={4}>
                  <Paper variant="outlined" sx={{ p: 1.5, textAlign: 'center', borderRadius: 2 }}>
                    <Whatshot color="action" />
                    <Typography variant="h6">0%</Typography>
                    <Typography variant="caption" color="text.secondary">
                      Комиссия
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </Stack>
          </Grid>

          {/* Правая колонка - Детали и рейтинг */}
          <Grid item xs={12} md={4}>
            <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, height: '100%' }}>
              <Stack spacing={2}>
                {/* Вердикт */}
                <Box textAlign="center">
                  <Chip
                    label={verdict}
                    color={getVerdictColor(verdict)}
                    sx={{ fontWeight: 'bold', mb: 1 }}
                  />
                  <br/>
                  {/* <Rating value={4.5} precision={0.5} readOnly /> */}
                  <Typography variant="caption" color="text.secondary">
                    Рекомендация системы
                  </Typography>
                </Box>

                <Divider />

                {/* Детали сделки */}
                <Box>
                  <Typography variant="subtitle2" gutterBottom color="text.secondary">
                    Детали сделки:
                  </Typography>
                  <Stack spacing={1}>
                    <Box display="flex" justifyContent="space-between">
                      <Typography variant="body2">Тип сделки:</Typography>
                      <Chip
                        label={deal_type === 'rent' ? 'Аренда' : 'Продажа'}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </Box>
                    <Box display="flex" justifyContent="space-between">
                      <Typography variant="body2">Тип объекта:</Typography>
                      <Typography variant="body2" fontWeight="medium">
                        {accommodation_type === 'flat' ? 'Квартира' : 'Апартаменты'}
                      </Typography>
                    </Box>
                    <Box display="flex" justifyContent="space-between">
                      <Typography variant="body2">Автор:</Typography>
                      <Typography variant="body2" fontWeight="medium">
                        {author}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>

                {/* Статистика */}
                {/* <Box sx={{ mt: 'auto' }}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Обновлено: сегодня
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    ID задачи: {task_id.slice(0, 8)}...
                  </Typography>
                </Box> */}
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </CardContent>

      <Divider />

      <CardActions sx={{ justifyContent: 'space-between', p: 2 }}>
        {/* <Button
          startIcon={<MonetizationOn />}
          variant="outlined"
          size="small"
        >
          Ипотека
        </Button>

        <Button
          startIcon={<CalendarToday />}
          variant="outlined"
          size="small"
        >
          Планировщик просмотров
        </Button> */}

        <Button
          variant="contained"
          color="primary"
          endIcon={<ArrowForward />}
          href={url}
          target="_blank"
        >
          Перейти на ЦИАН
        </Button>
      </CardActions>
    </Card>
  );
};
