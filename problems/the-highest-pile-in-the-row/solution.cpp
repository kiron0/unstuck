#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    long long n, k, stones;
    cin >> n >> k >> stones;
    long long left = k - 1, right = k, height = 1;
    stones -= n;
    while (stones > 0) {
        long long width = min(n, right) - max(1LL, left + 1) + 1;
        if (width == n) {
            height += stones / n;
            break;
        }
        if (stones < width) break;
        stones -= width;
        height++;
        left--;
        right++;
    }
    cout << height << "\n";
}
