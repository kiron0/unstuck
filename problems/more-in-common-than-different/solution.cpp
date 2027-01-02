#include <array>
#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    array<long long, 32> seen{};
    long long pairs = 0;
    while (n--) {
        unsigned box;
        cin >> box;
        int highest = 31 - __builtin_clz(box);
        pairs += seen[highest]++;
    }
    cout << pairs << "\n";
}
