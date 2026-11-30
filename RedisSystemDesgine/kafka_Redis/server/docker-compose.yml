
services:

  redis-1:
    image: redis:7.4
    container_name: redis-1
    command: redis-server /usr/local/etc/redis/redis.conf
    volumes:
      - ./redis/redis-1.conf:/usr/local/etc/redis/redis.conf
      - redis1_data:/data
    ports:
      - "6379:6379"
    networks:
      - redis-network

  redis-2:
    image: redis:7.4
    container_name: redis-2
    command: redis-server /usr/local/etc/redis/redis.conf
    volumes:
      - ./redis/redis-2.conf:/usr/local/etc/redis/redis.conf
      - redis2_data:/data
    ports:
      - "6380:6379"
    networks:
      - redis-network

  redis-3:
    image: redis:7.4
    container_name: redis-3
    command: redis-server /usr/local/etc/redis/redis.conf
    volumes:
      - ./redis/redis-3.conf:/usr/local/etc/redis/redis.conf
      - redis3_data:/data
    ports:
      - "6381:6379"
    networks:
      - redis-network

  redis-4:
    image: redis:7.4
    container_name: redis-4
    command: redis-server /usr/local/etc/redis/redis.conf
    volumes:
      - ./redis/redis-4.conf:/usr/local/etc/redis/redis.conf
      - redis4_data:/data
    ports:
      - "6382:6379"
    networks:
      - redis-network

  redis-5:
    image: redis:7.4
    container_name: redis-5
    command: redis-server /usr/local/etc/redis/redis.conf
    volumes:
      - ./redis/redis-5.conf:/usr/local/etc/redis/redis.conf
      - redis5_data:/data
    ports:
      - "6383:6379"
    networks:
      - redis-network

  redis-6:
    image: redis:7.4
    container_name: redis-6
    command: redis-server /usr/local/etc/redis/redis.conf
    volumes:
      - ./redis/redis-6.conf:/usr/local/etc/redis/redis.conf
      - redis6_data:/data
    ports:
      - "6384:6379"
    networks:
      - redis-network

  redis-cluster-init:
    image: redis:7.4
    container_name: redis-cluster-init
    depends_on:
      - redis-1
      - redis-2
      - redis-3
      - redis-4
      - redis-5
      - redis-6
    command: >
      sh -c "
      until redis-cli -h redis-1 ping; do sleep 1; done;
      redis-cli --cluster create
      redis-1:6379
      redis-2:6379
      redis-3:6379
      redis-4:6379
      redis-5:6379
      redis-6:6379
      --cluster-replicas 1
      --cluster-yes
      "
    networks:
      - redis-network

volumes:
  redis1_data:
  redis2_data:
  redis3_data:
  redis4_data:
  redis5_data:
  redis6_data:

networks:
  redis-network:
    driver: bridge
