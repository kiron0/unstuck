#include <algorithm>
#include <iostream>
#include <numeric>
using namespace std;

int main() {
    long long n, a, b, c;
    cin >> n >> a >> b >> c;
    long long ab = lcm(a, b), ac = lcm(a, c), bc = lcm(b, c), all = lcm(ab, c);
    long long low = 1, high = n * min({a, b, c});
    while (low < high) {
        long long middle = (low + high) / 2;
        long long minutes = middle / a + middle / b + middle / c;
        minutes -= middle / ab + middle / ac + middle / bc;
        minutes += middle / all;
        if (minutes >= n) high = middle;
        else low = middle + 1;
    }
    cout << low << "\n";
}
