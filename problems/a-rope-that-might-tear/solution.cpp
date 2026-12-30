#include <bits/stdc++.h>
using namespace std;

long long n, k;

long long reachOf(long long tests) {
    long long sum = 0, ways = 1;
    for (long long torn = 1; torn <= min(tests, k) && sum < n; torn++) {
        ways = ways * (tests - torn + 1) / torn;
        sum += ways;
    }
    return sum;
}

int main() {
    cin >> n >> k;
    long long low = 1, high = n;
    while (low < high) {
        long long middle = (low + high) / 2;
        if (reachOf(middle) >= n) high = middle;
        else low = middle + 1;
    }
    cout << low << ' ' << n - reachOf(low - 1) << '\n';
}
