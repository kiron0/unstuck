#include <bits/stdc++.h>
using namespace std;

int d;
long long ways[17][10];

bool isClear(int one, int other) {
    return abs(one - other) >= d;
}

long long below(long long border) {
    string shape = to_string(border);
    int size = shape.size();
    long long count = 0;
    for (int length = 1; length < size; length++) {
        for (int first = 1; first <= 9; first++) count += ways[length][first];
    }
    for (int i = 0; i < size; i++) {
        int limit = shape[i] - '0';
        for (int digit = i == 0; digit < limit; digit++) {
            if (i == 0 || isClear(shape[i - 1] - '0', digit)) count += ways[size - i][digit];
        }
        if (i > 0 && !isClear(shape[i - 1] - '0', limit)) break;
    }
    return count;
}

int main() {
    long long a, b;
    cin >> a >> b >> d;

    fill(ways[1], ways[1] + 10, 1);
    for (int length = 2; length <= 16; length++) {
        for (int first = 0; first < 10; first++) {
            for (int next = 0; next < 10; next++) {
                if (isClear(first, next)) ways[length][first] += ways[length - 1][next];
            }
        }
    }

    cout << below(b + 1) - below(a) << '\n';
}
